import { useState, useCallback } from 'react';
import { decodeAudioFile, decodeAudioBlob } from '../utils/audioProcessor';

interface AudioProcessorState {
  amplitudes: Float32Array | null;
  isProcessing: boolean;
  error: string | null;
  fileName: string | null;
}

export function useAudioProcessor() {
  const [state, setState] = useState<AudioProcessorState>({
    amplitudes: null,
    isProcessing: false,
    error: null,
    fileName: null,
  });

  const processFile = useCallback(async (file: File) => {
    setState({ amplitudes: null, isProcessing: true, error: null, fileName: file.name });
    try {
      const amplitudes = await decodeAudioFile(file);
      setState({ amplitudes, isProcessing: false, error: null, fileName: file.name });
    } catch (err) {
      setState({
        amplitudes: null,
        isProcessing: false,
        error: err instanceof Error ? err.message : 'Failed to process audio',
        fileName: file.name,
      });
    }
  }, []);

  const processBlob = useCallback(async (blob: Blob, name: string = 'Recording') => {
    setState({ amplitudes: null, isProcessing: true, error: null, fileName: name });
    try {
      const amplitudes = await decodeAudioBlob(blob);
      setState({ amplitudes, isProcessing: false, error: null, fileName: name });
    } catch (err) {
      setState({
        amplitudes: null,
        isProcessing: false,
        error: err instanceof Error ? err.message : 'Failed to process audio',
        fileName: name,
      });
    }
  }, []);

  const clear = useCallback(() => {
    setState({ amplitudes: null, isProcessing: false, error: null, fileName: null });
  }, []);

  return {
    ...state,
    processFile,
    processBlob,
    clear,
  };
}
