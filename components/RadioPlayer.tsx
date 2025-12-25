import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Radio, ChevronDown } from 'lucide-react';
import { RADIO_STATIONS } from '../constants';
import { RadioStation } from '../types';

export const RadioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStation, setCurrentStation] = useState<RadioStation>(RADIO_STATIONS[0]);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement>(null);

  // Handle Station Change
  const handleStationChange = (stationId: string) => {
    const station = RADIO_STATIONS.find(s => s.id === stationId);
    if (station) {
      setLoading(true);
      setCurrentStation(station);
      setIsPlaying(false);
      
      // Small timeout to allow state to settle before playing new source
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.load();
          audioRef.current.play().then(() => {
            setIsPlaying(true);
            setLoading(false);
          }).catch(err => {
            console.error("Playback error:", err);
            setLoading(false);
          });
        }
      }, 100);
    }
  };

  // Toggle Play/Pause
  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      setLoading(true);
      audioRef.current.play().then(() => {
        setIsPlaying(true);
        setLoading(false);
      }).catch(err => {
        console.error("Playback error:", err);
        setLoading(false);
      });
    }
  };

  // Handle Volume
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    if (audioRef.current) {
      audioRef.current.volume = newVol;
    }
    setIsMuted(newVol === 0);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    
    if (isMuted) {
      audioRef.current.volume = volume || 0.5;
      setIsMuted(false);
    } else {
      audioRef.current.volume = 0;
      setIsMuted(true);
    }
  };

  return (
    <div className="w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-islamic-cream relative z-10">
      {/* Header Decorative Pattern */}
      <div className="h-2 bg-gradient-to-r from-islamic-primary via-islamic-gold to-islamic-primary"></div>
      
      <div className="p-6 md:p-10 flex flex-col items-center justify-center text-center">
        
        {/* Icon & Status */}
        <div className={`mb-6 relative w-24 h-24 rounded-full flex items-center justify-center bg-islamic-cream/30 ${isPlaying ? 'animate-pulse-slow' : ''}`}>
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-islamic-gold/50 animate-spin-slow"></div>
          <Radio className={`w-10 h-10 ${isPlaying ? 'text-islamic-primary' : 'text-gray-400'}`} />
        </div>

        {/* Station Info */}
        <h2 className="text-2xl font-bold text-islamic-dark font-serif mb-2">
          {currentStation.name}
        </h2>
        <p className="text-islamic-primary/80 mb-8 font-medium">
          {isPlaying ? 'جاري البث الآن...' : 'البث متوقف'}
        </p>

        {/* Controls Container */}
        <div className="w-full max-w-md space-y-6">
          
          {/* Station Selector */}
          <div className="relative">
            <select 
              value={currentStation.id}
              onChange={(e) => handleStationChange(e.target.value)}
              className="w-full appearance-none bg-gray-50 border-2 border-islamic-cream text-gray-700 py-3 px-4 pr-10 rounded-xl focus:outline-none focus:border-islamic-primary focus:ring-1 focus:ring-islamic-primary transition-colors cursor-pointer font-semibold"
            >
              {RADIO_STATIONS.map(station => (
                <option key={station.id} value={station.id}>
                  {station.name}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
              <ChevronDown className="h-5 w-5" />
            </div>
          </div>

          {/* Main Play Button */}
          <div className="flex justify-center">
            <button
              onClick={togglePlay}
              disabled={loading}
              className={`
                w-20 h-20 flex items-center justify-center rounded-full shadow-lg transform transition-all hover:scale-105 active:scale-95
                ${loading 
                  ? 'bg-gray-200 cursor-wait' 
                  : 'bg-gradient-to-br from-islamic-primary to-emerald-600 hover:shadow-islamic-primary/40 text-white'
                }
              `}
              aria-label={isPlaying ? 'إيقاف مؤقت' : 'تشغيل'}
            >
              {loading ? (
                <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : isPlaying ? (
                <Pause className="w-8 h-8 fill-current" />
              ) : (
                <Play className="w-8 h-8 fill-current ml-1" />
              )}
            </button>
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-4 bg-gray-50 p-3 rounded-lg">
            <button onClick={toggleMute} className="text-gray-500 hover:text-islamic-primary transition-colors">
              {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-islamic-primary"
            />
          </div>

        </div>
      </div>

      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src={currentStation.url}
        preload="none"
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false);
          setLoading(false);
          alert('حدث خطأ أثناء تشغيل البث. يرجى المحاولة مرة أخرى أو اختيار قارئ آخر.');
        }}
      />
    </div>
  );
};