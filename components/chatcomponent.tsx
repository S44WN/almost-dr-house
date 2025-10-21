import React from "react";
import { Textarea } from "./ui/textarea";
import { useChat } from "ai/react";
import { Button } from "./ui/button";
import { CornerDownLeft, Loader2, TextSearch } from "lucide-react";
import { Badge } from "./ui/badge";
import Messages from "./messages";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import Markdown from "./markdown";

type Props = {
  reportData?: string;
};

const ChatComponent = ({ reportData }: Props) => {
  const { messages, input, handleInputChange, handleSubmit, isLoading, data } =
    useChat({
      api: "api/medichatgemini",
    });
  return (
    <div className="h-full warm-gradient relative flex flex-col min-h-[50vh] rounded-3xl p-5 gap-4 shadow-[0_10px_40px_-10px_rgba(28,34,58,0.3)] border border-primary/20">
      <Badge
        variant={"outline"}
        className={`absolute right-4 top-4 font-bold text-sm px-3 py-1 transition-all ${
          reportData
            ? "bg-accent text-accent-foreground border-accent accent-glow"
            : "bg-secondary text-primary border-primary"
        }`}
      >
        {reportData ? "✓ Report Added" : "No Report Added"}
      </Badge>
      <div className="flex-1" />
      <Messages messages={messages} isLoading={isLoading} />
      {data?.length !== undefined && data.length > 0 && (
        <Accordion type="single" className="text-sm" collapsible>
          <AccordionItem value="item-1" className="border-primary/30">
            <AccordionTrigger
              dir=""
              className="hover:text-accent font-semibold"
            >
              <span className="flex flex-row items-center gap-2">
                <TextSearch className="text-accent" /> Relevant Info
              </span>
            </AccordionTrigger>
            <AccordionContent className="whitespace-pre-wrap bg-card rounded-2xl p-5 mt-2 border-2 border-primary/20">
              <Markdown
                text={(data[data.length - 1] as any).retrievals as string}
              />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      )}
      <form
        className="relative overflow-hidden rounded-2xl bg-card shadow-[0_4px_20px_-5px_rgba(28,34,58,0.2)] hover:shadow-[0_8px_30px_-5px_rgba(28,34,58,0.3)] transition-all border border-primary/20"
        onSubmit={(event) => {
          event.preventDefault();
          handleSubmit(event, {
            data: {
              reportData: reportData as string,
            },
          });
        }}
      >
        <Textarea
          value={input}
          onChange={handleInputChange}
          placeholder="Type your query here..."
          className="min-h-12 resize-none border-0 p-4 shadow-none focus-visible:ring-2 focus-visible:ring-accent text-base"
        />
        <div className="flex items-center p-4 pt-0">
          <Button
            disabled={isLoading}
            type="submit"
            size="default"
            className="ml-auto bg-accent hover:bg-accent/90 text-white font-bold accent-glow px-5"
          >
            {isLoading ? "Analysing..." : "3. Ask"}
            {isLoading ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <CornerDownLeft className="size-4" />
            )}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ChatComponent;
