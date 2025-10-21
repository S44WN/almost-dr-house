import React, { ChangeEvent, useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import SocialMediaLinks from "./social-links";
// import { toast } from 'sonner'
import { useToast } from "@/components/ui/use-toast";

type Props = {
  onReportConfirmation: (data: string) => void;
};
const ReportComponent = ({ onReportConfirmation }: Props) => {
  const { toast } = useToast();

  const [base64Data, setBase64Data] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [reportData, setReportData] = useState("");
  function handleReportSelection(event: ChangeEvent<HTMLInputElement>): void {
    // Step 1: Check if there are files in the event target
    if (!event.target.files) return;

    // Step 2: Get the first file from the file list
    const file = event.target.files[0];

    // Step 3: Check if a file was indeed selected
    if (file) {
      let isValidImage = false;
      let isValidDoc = false;
      const validImages = ["image/jpeg", "image/png", "image/webp"];
      const validDocs = ["application/pdf"];
      if (validImages.includes(file.type)) {
        isValidImage = true;
      }
      if (validDocs.includes(file.type)) {
        isValidDoc = true;
      }
      if (!(isValidImage || isValidDoc)) {
        toast({
          variant: "destructive",
          description: "Filetype not supproted!",
        });
        return;
      }

      if (isValidImage) {
        compressImage(file, (compressedFile) => {
          const reader = new FileReader();

          reader.onloadend = () => {
            const base64String = reader.result as string;
            setBase64Data(base64String);
            console.log(base64String);
          };

          reader.readAsDataURL(compressedFile);
        });
      }

      if (isValidDoc) {
        const reader = new FileReader();
        // Docs are not compressed. Might add note that upto 1MB supported. Or use server side compression libraries.
        reader.onloadend = () => {
          const base64String = reader.result as string;
          setBase64Data(base64String);
          console.log(base64String);
        };

        reader.readAsDataURL(file);
      }
    }
  }

  function compressImage(file: File, callback: (compressedFile: File) => void) {
    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        // Create a canvas element
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        // Set  canvas dimensions to match the image
        canvas.width = img.width;
        canvas.height = img.height;

        // Draw the image onto the canvas
        ctx!.drawImage(img, 0, 0);

        // Apply basic compression (adjust quality as needed)
        const quality = 0.1; // Adjust quality as needed

        // Convert canvas to data URL
        const dataURL = canvas.toDataURL("image/jpeg", quality);

        // Convert data URL back to Blob
        const byteString = atob(dataURL.split(",")[1]);
        const ab = new ArrayBuffer(byteString.length);
        const ia = new Uint8Array(ab);
        for (let i = 0; i < byteString.length; i++) {
          ia[i] = byteString.charCodeAt(i);
        }
        const compressedFile = new File([ab], file.name, {
          type: "image/jpeg",
        });

        callback(compressedFile);
      };
      img.src = e.target!.result as string;
    };

    reader.readAsDataURL(file);
  }

  async function extractDetails(): Promise<void> {
    if (!base64Data) {
      toast({
        variant: "destructive",
        description: "Upload a valid report!",
      });
      return;
    }
    setIsLoading(true);

    const response = await fetch("api/extractreportgemini", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        base64: base64Data,
      }),
    });

    if (response.ok) {
      const reportText = await response.text();
      console.log(reportText);
      setReportData(reportText);
    }

    setIsLoading(false);
  }

  return (
    // <div className="grid w-full items-start gap-6">
    <div className="h-full flex flex-col">
      <fieldset className="relative flex-1 flex flex-col gap-5 rounded-3xl p-5 warm-gradient shadow-[0_10px_40px_-10px_rgba(28,34,58,0.3)] border border-primary/20">
        <legend className="text-lg font-bold text-foreground px-3 flex items-center gap-2">
          <span className="text-accent text-xl">📋</span> Medical Report
        </legend>
        {isLoading && (
          <div
            className={
              "absolute z-10 h-full w-full navy-gradient rounded-3xl flex flex-row items-center justify-center font-bold text-secondary text-lg"
            }
          >
            extracting...
          </div>
        )}
        <Input
          type="file"
          // accept='image/*'
          onChange={handleReportSelection}
          className="hover:border-accent transition-all cursor-pointer text-base font-medium p-3 rounded-xl bg-card shadow-sm"
        />
        <Button
          onClick={extractDetails}
          className="bg-primary hover:bg-primary/90 text-secondary shadow-lg font-bold text-base py-5 rounded-xl"
        >
          1. Upload File
        </Button>
        <Label className="font-bold text-foreground text-base">
          Report Summary
        </Label>
        <Textarea
          value={reportData}
          onChange={(e) => {
            setReportData(e.target.value);
          }}
          placeholder="Extracted data from the report will appear here. Get better recommendations by providing additional patient history and symptoms..."
          className="flex-1 resize-none p-4 shadow-inner focus-visible:ring-2 focus-visible:ring-accent rounded-2xl bg-card text-base"
        />
        <Button
          variant="destructive"
          className="bg-accent hover:bg-accent/90 text-white shadow-lg font-bold text-base py-5 rounded-xl accent-glow"
          onClick={() => {
            onReportConfirmation(reportData);
          }}
        >
          2. Looks Good
        </Button>
      </fieldset>
    </div>
  );
};

export default ReportComponent;
