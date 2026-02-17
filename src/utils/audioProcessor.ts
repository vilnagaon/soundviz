/**
 * Client-side audio processing using Web Audio API.
 * Replaces the legacy server-side FFmpeg/FFT pipeline.
 */

export async function decodeAudioFile(file: File): Promise<Float32Array> {
  const arrayBuffer = await file.arrayBuffer();
  const audioContext = new AudioContext();

  try {
    const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
    return processAudioBuffer(audioBuffer);
  } finally {
    await audioContext.close();
  }
}

export async function decodeAudioBlob(blob: Blob): Promise<Float32Array> {
  const arrayBuffer = await blob.arrayBuffer();
  const audioContext = new AudioContext();

  try {
    const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
    return processAudioBuffer(audioBuffer);
  } finally {
    await audioContext.close();
  }
}

function processAudioBuffer(audioBuffer: AudioBuffer): Float32Array {
  // Get mono channel data (average channels if stereo)
  const channelData = getMonoData(audioBuffer);

  // Compute RMS amplitude per window
  const windowSize = 1024;
  const hopSize = 512;
  const numWindows = Math.floor((channelData.length - windowSize) / hopSize) + 1;
  const amplitudes = new Float32Array(numWindows);

  let maxAmp = 0;

  for (let i = 0; i < numWindows; i++) {
    const start = i * hopSize;
    let sumSquares = 0;

    for (let j = 0; j < windowSize; j++) {
      const sample = channelData[start + j];
      sumSquares += sample * sample;
    }

    const rms = Math.sqrt(sumSquares / windowSize);
    amplitudes[i] = rms;

    if (rms > maxAmp) {
      maxAmp = rms;
    }
  }

  // Normalize to 0-1 range
  if (maxAmp > 0) {
    for (let i = 0; i < amplitudes.length; i++) {
      amplitudes[i] = amplitudes[i] / maxAmp;
    }
  }

  return amplitudes;
}

function getMonoData(audioBuffer: AudioBuffer): Float32Array {
  if (audioBuffer.numberOfChannels === 1) {
    return audioBuffer.getChannelData(0);
  }

  // Average all channels to mono
  const length = audioBuffer.length;
  const mono = new Float32Array(length);
  const numChannels = audioBuffer.numberOfChannels;

  for (let ch = 0; ch < numChannels; ch++) {
    const channelData = audioBuffer.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      mono[i] += channelData[i] / numChannels;
    }
  }

  return mono;
}

/**
 * Downsample amplitude data to the number of bars needed for rendering.
 * Based on legacy resolution algorithm.
 */
export function downsampleAmplitudes(
  amplitudes: Float32Array,
  barCount: number
): number[] {
  if (amplitudes.length === 0) return [];

  const result: number[] = [];
  const samplesPerBar = amplitudes.length / barCount;

  for (let i = 0; i < barCount; i++) {
    const start = Math.floor(i * samplesPerBar);
    const end = Math.floor((i + 1) * samplesPerBar);
    const count = end - start;

    if (count === 0) {
      result.push(0);
      continue;
    }

    let sum = 0;
    for (let j = start; j < end && j < amplitudes.length; j++) {
      sum += amplitudes[j];
    }
    result.push(sum / count);
  }

  return result;
}
