import { NextRequest, NextResponse } from "next/server";
import { Innertube, UniversalCache } from "youtubei.js";
import { groq } from "@/lib/groq";

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { url } = body;

        if (!url) {
            return NextResponse.json({ error: "URL is required" }, { status: 400 });
        }

        // Extract Video ID
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        const videoId = (match && match[2].length === 11) ? match[2] : null;

        if (!videoId) {
            return NextResponse.json({ error: "Invalid YouTube URL" }, { status: 400 });
        }

        // 1. Fetch Transcript using youtubei.js (Innertube)
        console.log(`Setting up Innertube for video: ${videoId}`);
        const yt = await Innertube.create({ cache: new UniversalCache(false), generate_session_locally: true });

        console.log("Fetching video info...");
        const info = await yt.getInfo(videoId);

        console.log("Fetching transcript data...");
        const transcriptData = await info.getTranscript();

        if (!transcriptData || !transcriptData.transcript) {
            return NextResponse.json({ error: "No transcript found for this video." }, { status: 400 });
        }

        // Extract text from transcript segments
        const fullTranscript = transcriptData.transcript.content?.body?.initial_segments.map((segment: any) => segment.snippet.text).join(" ") || "";

        if (!fullTranscript) {
            return NextResponse.json({ error: "Transcript is empty." }, { status: 400 });
        }

        console.log(`Transcript length: ${fullTranscript.length} chars`);

        // 2. Summarize using Groq (Faster than HF)
        const MAX_CHARS = 15000; // Groq can handle larger contexts
        const truncatedTranscript = fullTranscript.slice(0, MAX_CHARS);

        const prompt = `You are an expert AI study assistant. 
        Analyze the following video transcript and create concise, structured study notes.
        
        Format your response exactly like this:
        ## Study Notes: [Video Title/Topic]

        ### Key Concepts
        - **Concept 1**: Definition/Explanation
        - **Concept 2**: Definition/Explanation

        ### Best Practices / Key Takeaways
        1. Point 1
        2. Point 2

        ### Summary
        A brief 2-3 sentence summary of the entire video.

        ----------------
        Transcript:
        ${truncatedTranscript}`;

        console.log("Sending to Groq...");

        const completion = await groq.chat.completions.create({
            messages: [
                { role: "system", content: "You are a helpful AI assistant that generates structured study notes." },
                { role: "user", content: prompt }
            ],
            model: "llama-3.3-70b-versatile", // Or "mixtral-8x7b-32768"
            temperature: 0.5,
            max_tokens: 1024,
        });

        const summary = completion.choices[0]?.message?.content || "No summary generated.";
        console.log("Summary generated!");

        return NextResponse.json({ summary });

    } catch (error: any) {
        console.error("Summarization error:", error);
        return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
    }
}
