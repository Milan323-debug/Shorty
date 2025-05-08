import { ScrollArea } from '@/components/ui/scroll-area';
import React, { useState } from 'react'

const voiceOptions = [
    {
        "value": "af_sarah",
        "name": "Sarah (Female)",
    },
    {
        "value": "af_sky",
        "name": "sky(Female)",
    },
    {
        "value": "am_adam",
        "name": "Adam (Male)",    
    },
    {
        "value": "bm_daniel",
        "name": "Daniel (Male)"
    },
    {
        "value": "bm_fable",
        "name": "Fable (Male)"
    },
    {
        "value": "bm_george",
        "name": "George (Male)"
    },
    {
        "value": "bm_lewis",
        "name": "Lewis (Male)"
    },
    {
        "value": "ff_siwis",
        "name": "Siwis (Female)"
    },
    {
        "value": "hf_alpha",
        "name": "Alpha (Female)"
    },
    {
        "value": "hf_beta",
        "name": "Beta (Female)"
    },
    {
        "value": "hm_omega",
        "name": "Omega (Male)"
    },
    {
        "value": "hm_psi",
        "name": "Psi (Male)"
    },
    {
        "value": "aura-asteria-en",
        "name": "Asteria (Female)"
    },
    {
        "value": "aura-orion-en",
        "name": "Orion (Male)"
    },
    {
        "value": "aura-arcas-en",
        "name": "Arcas (Male)"
    },
    {
        "value": "aura-perseus-en",
        "name": "Perseus (Male)"
    },
    {
        "value": "aura-angus-en",
        "name": "Angus (Male)"
    },
    {
        "value": "aura-orpheus-en",
        "name": "Orpheus (Male)"
    },
    {
        "value": "aura-helios-en",
        "name": "Helios (Male)"
    },
    {
        "value": "aura-zeus-en",
        "name": "Zeus (Male)"
    }
]

const Voice = ({ onHandleInputChange }) => {
    const [selectedVoice, setSelectedVoice] = useState();

    const handleVoiceSelect = (voice) => {
        setSelectedVoice(voice.value);
        onHandleInputChange("voice", voice.value);
    };

    return (
        <div className="mt-8">
            <h2 className="text-xl font-semibold bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] bg-clip-text text-transparent">Video Voice</h2>
            <p className='text-sm text-gray-400 mt-1 mb-4'>Select a voice for your video</p>
            <ScrollArea className='h-[200px] w-full rounded-lg p-1'>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pr-4'>
                    {voiceOptions.map((voice, index) => (
                        <div
                            key={index}
                            onClick={() => handleVoiceSelect(voice)}
                            className={`cursor-pointer p-4 rounded-lg transition-all duration-300 ${
                                selectedVoice === voice.value
                                    ? "bg-[#03e37e]/20 border-[#03e37e] shadow-lg shadow-[#03e37e]/10"
                                    : "bg-[#00203F]/10 hover:bg-[#00203F]/20 border-transparent hover:border-[#03e37e]/30"
                            } border flex items-center justify-center`}
                        >
                            <h3 className="text-lg font-semibold text-white">{voice.name}</h3>
                        </div>
                    ))}
                </div>
            </ScrollArea>
        </div>
    );
};

export default Voice;