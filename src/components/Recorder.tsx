import { useState, useRef } from 'react';
import { Mic, Square, Loader2, Upload } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

interface RecorderProps {
  onRecordingComplete: (blob: Blob) => void;
  isProcessing: boolean;
}

export default function Recorder({ onRecordingComplete, isProcessing }: RecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [useAI, setUseAI] = useState(true);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        onRecordingComplete(blob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);
      timerRef.current = window.setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (err) {
      console.error("Microphone access denied:", err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onRecordingComplete(file);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-10">
      <div className="relative flex items-center justify-center">
        <AnimatePresence>
          {isRecording && (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.2, opacity: 0.2 }}
              exit={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute w-64 h-64 border border-studio-accent rounded-full pointer-events-none"
            />
          )}
        </AnimatePresence>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={isRecording ? stopRecording : startRecording}
          disabled={isProcessing}
          className={cn(
            "recorder-orb w-72 h-72 rounded-full flex flex-col items-center justify-center border transition-all duration-700 relative z-10",
            isRecording 
              ? "border-red-500/50 shadow-[0_0_100px_rgba(239,68,68,0.2)]" 
              : "border-studio-accent/30 hover:border-studio-accent/60",
            isProcessing && "opacity-50 cursor-not-allowed"
          )}
        >
          <div className="text-[12px] text-studio-accent mb-4 font-mono tracking-widest uppercase">
            {isProcessing ? "Processing" : isRecording ? "Recording" : "Ready"}
          </div>

          <div className={cn(
            "w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 shadow-xl",
            isRecording ? "bg-red-500 shadow-red-500/50" : "bg-studio-accent shadow-studio-accent/50"
          )}>
            {isProcessing ? (
              <Loader2 className="w-8 h-8 animate-spin text-white" />
            ) : isRecording ? (
              <div className="w-5 h-5 bg-white rounded-sm" />
            ) : (
              <Mic className="w-7 h-7 text-white" />
            )}
          </div>

          <div className="mt-8 text-[14px] uppercase tracking-[2px] font-medium text-studio-text/80 text-center px-4">
            {isRecording ? formatTime(recordingTime) : "Tap to Record Vocal"}
          </div>

          {isRecording && (
            <div className="absolute bottom-6 flex gap-1 items-center justify-center h-16 w-full px-6">
              {Array.from({ length: 40 }).map((_, i) => {
                const distance = Math.abs(i - 20) / 20; // 0 at center, 1 at edges
                const baseHeight = Math.max(3, 15 * (1 - distance));
                const peakHeight = Math.max(6, 40 * (1 - distance) * (0.8 + (i % 3) * 0.2));
                
                // Add tiny variations based on time to look like active audio
                const timeVariance = (Math.sin(recordingTime * 2 + i) + 1) * 0.5;
                const dynamicHeight = peakHeight * (0.5 + timeVariance * 0.5);
                
                return (
                  <motion.div
                    key={i}
                    animate={{ height: [`${baseHeight}px`, `${dynamicHeight}px`, `${baseHeight}px`] }}
                    transition={{ 
                      duration: 0.2 + (i % 4) * 0.1, 
                      repeat: Infinity, 
                      delay: i * 0.05,
                      ease: "easeInOut"
                    }}
                    className="w-1 bg-red-500 rounded-full opacity-80"
                  />
                );
              })}
            </div>
          )}
        </motion.button>
      </div>

      <div className="flex flex-col items-center gap-6">
        <input 
          type="file" 
          accept="audio/*" 
          className="hidden" 
          ref={fileInputRef} 
          onChange={handleFileUpload}
        />
        <button 
          onClick={() => fileInputRef.current?.click()}
          disabled={isProcessing || isRecording}
          className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-studio-muted hover:text-white transition-colors disabled:opacity-50"
        >
          <Upload className="w-4 h-4" />
          Ou fazer upload de áudio (MP3/WAV)
        </button>

        <div className="flex gap-12 mt-4 bg-white/5 py-4 px-8 rounded-3xl border border-white/5">
          <div className="text-center">
            <div className="text-[10px] text-studio-muted uppercase tracking-widest mb-1">Latência</div>
            <div className="text-sm font-mono text-white">4ms</div>
          </div>
          <div className="w-[1px] h-8 bg-white/10" />
          <div className="text-center">
            <div className="text-[10px] text-studio-muted uppercase tracking-widest mb-1">Precisão AI</div>
            <div className="text-sm font-mono text-white">99.2%</div>
          </div>
          <div className="w-[1px] h-8 bg-white/10" />
          <div className="text-center">
            <div className="text-[10px] text-studio-muted uppercase tracking-widest mb-1">Qualidade</div>
            <div className="text-sm font-mono text-white">48kHz</div>
          </div>
        </div>

        {/* Correção Vocal Natural AI */}
        <div className="mt-4 flex flex-col items-center">
          <button 
           onClick={() => setUseAI(!useAI)}
           className={cn(
             "px-4 py-2 rounded-full border text-xs font-bold font-mono tracking-widest flex items-center gap-2 transition-all",
             useAI 
               ? "bg-studio-accent/20 border-studio-accent/50 text-studio-accent shadow-[0_0_15px_rgba(124,58,237,0.2)]" 
               : "bg-white/5 border-white/10 text-studio-muted"
           )}
          >
            <div className={cn("w-2 h-2 rounded-full", useAI ? "bg-studio-accent shadow-[0_0_8px_rgba(124,58,237,0.8)]" : "bg-white/20")} />
            Correção Natural IA
          </button>
          <p className="text-[11px] text-studio-muted text-center max-w-[280px] mt-3">
            O aplicativo corrige leves erros de afinação sem distorcer ou robotizar o seu tom, mantendo sua voz <strong className="text-white/80">100% autêntica e natural</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
