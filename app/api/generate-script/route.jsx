import { generateScript } from "@/configs/AiModel";
import { NextResponse } from "next/server";

const SCRIPT_PROMPT = `Create two different concise, engaging 30-second video scripts about: {topic}

Requirements:
- Each script should be a single, continuous narrative
- Do not include timestamps, scene descriptions, or technical directions
- Focus on the story or message
- Keep each script between 60-80 words
- Return EXACTLY two scripts

The response MUST be in this EXACT format (no timestamps or segments allowed):
{
    "script": [
        {
            "content": "Write the first complete script here as a single paragraph"
        },
        {
            "content": "Write the second complete script here as a single paragraph"
        }
    ]
}`;

export async function POST(req) {
    try {
        const { topic } = await req.json();

        if (!topic) {
            return NextResponse.json(
                { message: "Topic is required" },
                { status: 400 }
            );
        }

        const PROMPT = SCRIPT_PROMPT.replace("{topic}", topic);
        const result = await generateScript.sendMessage(PROMPT);
        const response = await result.response.text();
        
        try {
            let parsedResponse = JSON.parse(response);
            
            // Strict validation of response format
            if (!parsedResponse.script || 
                !Array.isArray(parsedResponse.script) || 
                parsedResponse.script.length !== 2) {
                throw new Error("Invalid response format - expecting exactly 2 scripts");
            }

            // Validate and clean up each script
            const validScripts = parsedResponse.script
                .map(script => {
                    // Handle both string and object formats
                    const content = typeof script === 'object' ? script.content : script;
                    
                    // If content is an array or has time segments, join it into a single string
                    if (Array.isArray(content)) {
                        const joinedContent = content
                            .map(segment => typeof segment === 'object' ? segment.voiceover : segment)
                            .filter(text => typeof text === 'string')
                            .join(' ');
                        return { content: joinedContent };
                    }
                    
                    return { content: String(content) };
                })
                .filter(script => script.content && script.content.trim().length > 0);

            if (validScripts.length === 0) {
                throw new Error("No valid scripts found in response");
            }

            return NextResponse.json({ script: validScripts });

        } catch (parseError) {
            console.error("Parse error:", parseError);
            // If parsing fails, try to extract any text content as a single script
            const textContent = response.replace(/[\\{\\}\\[\\]"]/g, '').trim();
            if (!textContent) {
                throw new Error("Failed to parse response and no valid text found");
            }
            
            return NextResponse.json({
                script: [{
                    content: textContent
                }]
            });
        }
    } catch (error) {
        console.error("Script generation error:", error);
        return NextResponse.json(
            { message: error.message || "Failed to generate script" },
            { status: 500 }
        );
    }
}