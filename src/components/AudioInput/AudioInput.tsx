import { useState } from 'react';
import FileUpload from './FileUpload';
import MicRecorder from './MicRecorder';

type InputTab = 'upload' | 'record';

interface AudioInputProps {
  onFileSelected: (file: File) => void;
  onRecordingComplete: (blob: Blob) => void;
  isProcessing: boolean;
  fileName: string | null;
}

export default function AudioInput({
  onFileSelected,
  onRecordingComplete,
  isProcessing,
  fileName,
}: AudioInputProps) {
  const [activeTab, setActiveTab] = useState<InputTab>('upload');

  return (
    <div className="audio-input">
      <div className="input-tabs">
        <button
          className={`input-tab ${activeTab === 'upload' ? 'active' : ''}`}
          onClick={() => setActiveTab('upload')}
        >
          Upload
        </button>
        <button
          className={`input-tab ${activeTab === 'record' ? 'active' : ''}`}
          onClick={() => setActiveTab('record')}
        >
          Record
        </button>
      </div>

      <div className="input-content">
        {activeTab === 'upload' && (
          <FileUpload onFileSelected={onFileSelected} isProcessing={isProcessing} />
        )}
        {activeTab === 'record' && (
          <MicRecorder onRecordingComplete={onRecordingComplete} isProcessing={isProcessing} />
        )}
      </div>

      {fileName && !isProcessing && (
        <div className="audio-info">
          <span className="audio-file-name">{fileName}</span>
        </div>
      )}
    </div>
  );
}
