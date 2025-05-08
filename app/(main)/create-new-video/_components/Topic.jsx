"use client";
import { Input } from "@/components/ui/input";
import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2Icon, SparklesIcon } from "lucide-react";
import axios from "axios";

const suggestions = [
  "Historical Story",
  "Educational Video",
  "Comedy Video",
  "Entertainment Video",
  "AI Innovation",
  "Space Mystery",
  "Motivational Story",
  "Horror Story",
  "Science Fiction",
  "Technology",
  "Travel Vlog",
  "Music Video",
  "Documentary",
  "Cooking Video",
  "Fitness Video",
  "Gaming Video",
  "Sports Video",
];

const Topic = ({ onHandleInputChange }) => {
  const [selectedScriptIndex, setSelectedScriptIndex] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [scripts, setScripts] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const GenarateScript = async () => {
    if (!selectedTopic) {
      setError("Please select or enter a topic first");
      return;
    }

    setLoading(true);
    setError(null);
    setSelectedScriptIndex(null);
    setScripts(null);
    
    try {
      const response = await axios.post("/api/generate-script", {
        topic: selectedTopic,
      });
      
      const scriptData = response.data?.script;
      
      if (!scriptData || !Array.isArray(scriptData) || scriptData.length === 0) {
        throw new Error("Invalid response format from API");
      }

      setScripts(scriptData);
      setError(null);
      
    } catch (error) {
      console.error("Error generating script:", error);
      setError(error.response?.data?.message || error.message || "Failed to generate script. Please try again.");
      setScripts(null);
    } finally {
      setLoading(false);
    }
  };

  const handleScriptSelect = (index, script) => {
    if (!script?.content) {
      setError("Invalid script format");
      return;
    }

    setSelectedScriptIndex(index);
    onHandleInputChange("script", script.content);
  };

  return (
    <div className="mb-6">
      <h2 className="text-xl font-semibold bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] bg-clip-text text-transparent">Project Title</h2>
      <Input
        placeholder="Enter your project title"
        onChange={(e) => onHandleInputChange("title", e.target.value)}
        className="mt-2 border-[#03e37e]/20 focus:border-[#1d8bf9]/50 transition-all duration-300 hover:border-[#1d8bf9]/30"
      />
      <div className="mt-6">
        <h2 className="text-xl font-semibold bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] bg-clip-text text-transparent">Video Topic</h2>
        <p className="text-sm text-gray-400 mt-1">Select topic for your video</p>

        <Tabs defaultValue="suggestions" className="w-full mt-3">
          <TabsList className="bg-[#00203F]/20 p-1 backdrop-blur-sm">
            <TabsTrigger value="suggestions" className="data-[state=active]:bg-[#03e37e]/20 data-[state=active]:text-[#03e37e] transition-all duration-300">Suggestions</TabsTrigger>
            <TabsTrigger value="custom" className="data-[state=active]:bg-[#03e37e]/20 data-[state=active]:text-[#03e37e] transition-all duration-300">Custom</TabsTrigger>
          </TabsList>
          <TabsContent value="suggestions">
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion, index) => (
                <Button
                  variant={suggestion === selectedTopic ? "default" : "outline"}
                  key={index}
                  className={`
                    ${suggestion === selectedTopic
                      ? "bg-[#777779] text-white hover:bg-[#40745d]"
                      : "hover:bg-[#03e37e]/10"
                    }
                    transition-colors duration-200
                  `}
                  onClick={() => {
                    setSelectedTopic(suggestion);
                    onHandleInputChange("topic", suggestion);
                  }}
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="custom">
            <div>
              <Textarea
                placeholder="Enter your topic"
                onChange={(e) => {
                  setSelectedTopic(e.target.value);
                  onHandleInputChange("topic", e.target.value);
                }}
              />
            </div>
          </TabsContent>
        </Tabs>

        {error && (
          <p className="mt-2 text-sm text-red-500">{error}</p>
        )}

        {scripts?.length > 0 && (
          <div className="mt-4">
            <h2 className="text-xl font-semibold bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] bg-clip-text text-transparent mb-2">Select a Script</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {scripts.map((script, index) => {
                const content = typeof script === 'object' ? script.content : script;
                return (
                  <div
                    key={index}
                    className={`p-4 border rounded-lg cursor-pointer transition-all duration-300 hover:border-[#03e37e]/30 ${
                      selectedScriptIndex === index
                        ? "border-[#03e37e] bg-[#03e37e]/10"
                        : "border-[#03e37e]/20"
                    }`}
                    onClick={() => handleScriptSelect(index, script)}
                  >
                    <p className="text-sm text-gray-300">{content}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-6">
          <h2 className="text-xl font-semibold bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] bg-clip-text text-transparent">Video Description</h2>
          <Textarea
            placeholder="Enter your video description"
            onChange={(e) => onHandleInputChange("description", e.target.value)}
            className="mt-2 border-[#03e37e]/20 focus:border-[#1d8bf9]/50 transition-all duration-300 hover:border-[#1d8bf9]/30"
          />
        </div>

        {!scripts && (
          <Button
            className="mt-4"
            size="sm"
            disabled={loading || !selectedTopic}
            onClick={GenarateScript}
          >
            {loading ? (
              <>
                <Loader2Icon className="animate-spin mr-2" />
                Generating...
              </>
            ) : (
              <>
                <SparklesIcon className="mr-2" />
                Generate Script
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  );
};

export default Topic;
