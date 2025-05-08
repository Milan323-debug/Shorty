"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  Book, 
  HelpCircle, 
  Mail, 
  MessageCircle, 
  PlayCircle, 
  Sparkles 
} from "lucide-react";

export default function HelpPage() {
  const faqs = [
    {
      question: "How do credits work?",
      answer: "Credits are used to generate videos. Each video creation consumes one credit from your account balance. You can purchase more credits from the settings page."
    },
    {
      question: "What video styles are available?",
      answer: "We offer various video styles including Cartoon, Fantasy, Historical, Surrealism, and more. Each style gives your video a unique look and feel."
    },
    {
      question: "How long does video generation take?",
      answer: "Video generation typically takes 2-5 minutes depending on the length and complexity of your content. You'll be notified when your video is ready."
    },
    {
      question: "Can I edit my videos after generation?",
      answer: "Currently, videos cannot be edited after generation. We recommend reviewing your settings carefully before creating a video."
    }
  ];

  const tutorials = [
    {
      title: "Getting Started",
      description: "Learn the basics of creating your first video",
      icon: PlayCircle
    },
    {
      title: "Advanced Features",
      description: "Discover tips and tricks for better videos",
      icon: Sparkles
    },
    {
      title: "User Guide",
      description: "Detailed documentation of all features",
      icon: Book
    }
  ];

  return (
    <div className="container max-w-5xl mx-auto">
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] bg-clip-text text-transparent">Help Center</h2>
          <p className="text-sm text-gray-400 mt-1">Find answers and learn how to make the most of Shorty.</p>
        </div>
        
        <Separator />

        <ScrollArea className="h-[calc(100vh-12rem)]">
          <div className="space-y-8">
            {/* Quick Support */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-6 rounded-lg border border-[#03e37e]/20 bg-[#00203F]/50 space-y-4">
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-6 h-6 text-[#03e37e]" />
                  <h3 className="text-lg font-medium">Live Chat Support</h3>
                </div>
                <p className="text-sm text-gray-400">Get instant help from our support team</p>
                <Button variant="outline" className="w-full hover:bg-[#03e37e]/10">
                  Start Chat
                </Button>
              </div>

              <div className="p-6 rounded-lg border border-[#03e37e]/20 bg-[#00203F]/50 space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-6 h-6 text-[#03e37e]" />
                  <h3 className="text-lg font-medium">Email Support</h3>
                </div>
                <p className="text-sm text-gray-400">Send us an email for detailed assistance</p>
                <Button variant="outline" className="w-full hover:bg-[#03e37e]/10">
                  Contact Us
                </Button>
              </div>
            </div>

            {/* Video Tutorials */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Video Tutorials</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {tutorials.map((tutorial, index) => (
                  <div 
                    key={index}
                    className="p-4 rounded-lg border border-[#03e37e]/20 bg-[#00203F]/50 space-y-3 hover:border-[#03e37e]/40 transition-colors duration-200"
                  >
                    <div className="flex items-center gap-3">
                      <tutorial.icon className="w-5 h-5 text-[#03e37e]" />
                      <h4 className="font-medium">{tutorial.title}</h4>
                    </div>
                    <p className="text-sm text-gray-400">{tutorial.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Frequently Asked Questions</h3>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div 
                    key={index}
                    className="p-4 rounded-lg border border-[#03e37e]/20 bg-[#00203F]/50"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <HelpCircle className="w-5 h-5 text-[#03e37e]" />
                      <h4 className="font-medium">{faq.question}</h4>
                    </div>
                    <p className="text-sm text-gray-400 pl-8">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}