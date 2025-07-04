import { Share2 } from "lucide-react";
import { toast } from "./ui/use-toast";
import React from "react";

const ShareButton: React.FC<{ url: string }> = ({ url }) => {
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Check this out!",
          url,
        });
        toast({
          title: "Thanks for sharing!",
          description: "We appreciate your support",
        });
      } catch (error) {
        toast({
          title: "Sharing failed",
          description: "Please try again",
          variant: "destructive",
        });
      }
    } else {
      try {
        await navigator.clipboard.writeText(url);
        toast({
          title: "Link copied to clipboard!",
          description: "You can now share it with your friends",
        });
      } catch (error) {
        toast({
          title: "Failed to copy link",
          description: "Please try again",
          variant: "destructive",
        });
      }
    }
  };

  return <Share2 onClick={handleShare} className="" />;
};

export default ShareButton;
