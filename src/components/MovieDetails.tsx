import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieDetails, getMovieCredits, getMovieVideos, getMovieWatchProviders, getMovieReleaseDates, Movie, TMDB_IMAGE_BASE_URL } from '../lib/tmdb';
import { Star, Clock, Calendar, ChevronLeft, Play, Heart, X, Youtube, ExternalLink } from 'lucide-react';
import { isFavorite, toggleFavorite } from '../lib/storage';
import { motion, AnimatePresence } from 'framer-motion';
import { YOUTUBE_CHANNELS } from '../constants/channels';

interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string;
}

interface CrewMember {
  id: number;
  name: string;
  job: string;
}

export const MovieDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<any>(null);
  const [cast, setCast] = useState<CastMember[]>([]);
  const [directors, setDirectors] = useState<CrewMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [favorite, setFavorite] = useState(false);
  const [videoKey, setVideoKey] = useState<string | null>(null);
  const [showPlayer, setShowPlayer] = useState(false);
  const [watchProviders, setWatchProviders] = useState<any>(null);
  const [ageRating, setAgeRating] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      if (!id) return;
      setLoading(true);
      setVideoKey(null);
      setShowPlayer(false);
      try {
        const [movieData, providersData, ptVideosData, releaseDatesData] = await Promise.all([
          getMovieDetails(Number(id)),
          getMovieWatchProviders(Number(id)),
          getMovieVideos(Number(id), 'pt-BR'),
          getMovieReleaseDates(Number(id))
        ]);
        
        setMovie(movieData);
        setCast(movieData.credits?.cast?.slice(0, 10) || []);
        setDirectors(movieData.credits?.crew?.filter((person: any) => person.job === 'Director') || []);
        setFavorite(isFavorite(Number(id)));
        setWatchProviders(providersData.results?.BR || null);
        
        // Extract Brazilian Age Rating
        const brRelease = releaseDatesData.results?.find((r: any) => r.iso_3166_1 === 'BR');
        if (brRelease && brRelease.release_dates.length > 0) {
          const rating = brRelease.release_dates[0].certification;
          setAgeRating(rating || 'L');
        } else {
          setAgeRating('L');
        }

        // Improved video discovery logic: Priority to Portuguese videos
        const ptVideos = ptVideosData.results || [];
        const enVideos = movieData.videos?.results || [];
        const allVideos = [...ptVideos, ...enVideos];
        const youtubeVideos = allVideos.filter((v: any) => v.site === 'YouTube');
        
        // Priority: Full Movie > Trailer > Teaser > Any
        const bestVideo = 
          youtubeVideos.find((v: any) => v.name.toLowerCase().includes('filme completo') || v.name.toLowerCase().includes('full movie')) ||
          youtubeVideos.find((v: any) => v.type === 'Trailer') ||
          youtubeVideos.find((v: any) => v.type === 'Featurette') ||
          youtubeVideos.find((v: any) => v.type === 'Teaser') ||
          youtubeVideos[0];
          
        if (bestVideo) {
          setVideoKey(bestVideo.key);
        }
      } catch (error) {
        console.error('Erro ao carregar detalhes do filme:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  const getRatingColor = (rating: string) => {
    switch (rating) {
      case 'L': return 'bg-green-500';
      case '10': return 'bg-blue-500';
      case '12': return 'bg-yellow-500';
      case '14': return 'bg-orange-500';
      case '16': return 'bg-red-500';
      case '18': return 'bg-black border border-white/20';
      default: return 'bg-zinc-700';
    }
  };

  const handleToggleFavorite = () => {
    if (movie) {
      toggleFavorite(movie);
      setFavorite(!favorite);
    }
  };

  const handleSearchOnYouTube = () => {
    if (movie) {
      // Prioritize Cine Antiqua (Black, Gold, Red), ComunaFlix and Mr Filmes Antigos
      const query = encodeURIComponent(`${movie.title} ${new Date(movie.release_date).getFullYear()} filme completo dublado legendado Cine Antiqua ComunaFlix Mr Filmes Antigos`);
      window.open(`https://www.youtube.com/results?search_query=${query}`, '_blank');
    }
  };

  if (loading) return <div className="min-h-screen bg-black flex items-center justify-center text-white">Carregando...</div>;
  if (!movie) return <div className="min-h-screen bg-black flex items-center justify-center text-white">Filme não encontrado</div>;

  return (
    <div className="min-h-screen bg-black pb-20">
      <div className="relative h-[60vh] w-full group">
        <img
          src={`${TMDB_IMAGE_BASE_URL}/original${movie.backdrop_path}`}
          alt={movie.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-6">
          {videoKey ? (
            <button 
              onClick={() => setShowPlayer(true)}
              className="group/play flex flex-col items-center gap-3"
            >
              <div className="p-6 bg-red-600 hover:bg-red-500 rounded-full text-white shadow-[0_0_50px_rgba(220,38,38,0.5)] transition-all hover:scale-110 border border-red-400/50">
                <Play className="w-12 h-12 fill-white" />
              </div>
              <span className="text-white font-black uppercase italic tracking-widest text-sm drop-shadow-lg">Assistir no YouTube</span>
            </button>
          ) : (
            <button 
              onClick={handleSearchOnYouTube}
              className="group/search flex flex-col items-center gap-3"
            >
              <div className="p-6 bg-zinc-800 hover:bg-zinc-700 rounded-full text-white transition-all hover:scale-110 border border-zinc-600">
                <Play className="w-12 h-12 fill-white" />
              </div>
              <span className="text-white font-black uppercase italic tracking-widest text-sm drop-shadow-lg">Procurar Filme Completo</span>
            </button>
          )}
        </div>
        
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-24 left-4 md:left-8 flex items-center gap-2 px-4 py-2 bg-black/50 hover:bg-black/80 rounded-full text-white backdrop-blur-md transition-colors z-30 border border-white/10"
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="font-bold text-sm uppercase tracking-widest">Voltar</span>
        </button>
      </div>

      <AnimatePresence>
        {showPlayer && videoKey && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-0 md:p-8"
            onClick={() => setShowPlayer(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full h-full max-w-6xl aspect-video bg-black rounded-none md:rounded-2xl overflow-hidden shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/80 to-transparent z-10 flex justify-between items-center">
                <h2 className="text-white font-bold uppercase tracking-widest text-sm">{movie.title} (YouTube)</h2>
                <button 
                  onClick={() => setShowPlayer(false)}
                  className="p-2 bg-black/50 hover:bg-black/80 rounded-full text-white transition-colors border border-white/10 backdrop-blur-md"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <iframe
                src={`https://www.youtube.com/embed/${videoKey}?autoplay=1&modestbranding=1&rel=0&showinfo=0`}
                title={movie.title}
                className="w-full h-full border-none"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 -mt-32 relative z-10">
        <div className="flex flex-col md:flex-row gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-64 flex-shrink-0 hidden md:block"
          >
            <img
              src={`${TMDB_IMAGE_BASE_URL}/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-full rounded-2xl shadow-2xl border border-zinc-800"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <div className="flex-1 pt-8 md:pt-32">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-4xl md:text-6xl font-black text-white mb-4 uppercase italic tracking-tighter">
                {movie.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-6 text-zinc-400 mb-8">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                  <span className="text-white font-bold text-lg">{movie.vote_average.toFixed(1)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>{movie.runtime} min</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <span>{new Date(movie.release_date).getFullYear()}</span>
                </div>
                {ageRating && (
                  <div className={`px-2 py-0.5 rounded text-white font-bold text-sm ${getRatingColor(ageRating)}`}>
                    {ageRating}
                  </div>
                )}
                <div className="flex gap-2">
                  {movie.genres.map((genre: any) => (
                    <span key={genre.id} className="px-3 py-1 bg-zinc-800 rounded-full text-xs font-bold text-zinc-300 uppercase tracking-widest">
                      {genre.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-4 mb-12">
                {videoKey ? (
                  <button 
                    onClick={() => setShowPlayer(true)}
                    className="flex items-center gap-2 px-8 py-3 bg-red-600 text-white font-bold rounded-md hover:bg-red-500 transition-colors shadow-lg"
                  >
                    <Play className="w-5 h-5 fill-white" />
                    Assistir no YouTube
                  </button>
                ) : (
                  <button 
                    onClick={handleSearchOnYouTube}
                    className="flex items-center gap-2 px-8 py-3 bg-zinc-800 text-white font-bold rounded-md hover:bg-zinc-700 transition-colors border border-zinc-700"
                  >
                    <Play className="w-5 h-5" />
                    Procurar Filme Completo
                  </button>
                )}
                
                <button 
                  onClick={handleToggleFavorite}
                  className={`flex items-center gap-2 px-8 py-3 font-bold rounded-md transition-colors border ${
                    favorite ? 'bg-red-500 border-red-500 text-white' : 'bg-transparent border-zinc-700 text-white hover:bg-zinc-800'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${favorite ? 'fill-white' : ''}`} />
                  {favorite ? 'Na Minha Lista' : 'Adicionar à Lista'}
                </button>
              </div>

              {watchProviders && (
                <div className="mb-12 p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800 backdrop-blur-sm">
                  <h3 className="text-zinc-500 text-xs uppercase font-bold tracking-widest mb-4">Disponível Gratuitamente em</h3>
                  <div className="flex flex-wrap gap-6">
                    {watchProviders.flatrate?.map((provider: any) => (
                      <div key={provider.provider_id} className="flex items-center gap-3">
                        <img 
                          src={`${TMDB_IMAGE_BASE_URL}/w92${provider.logo_path}`} 
                          alt={provider.provider_name}
                          className="w-8 h-8 rounded-lg"
                        />
                        <span className="text-white text-sm font-medium">{provider.provider_name}</span>
                      </div>
                    ))}
                    {watchProviders.free?.map((provider: any) => (
                      <div key={provider.provider_id} className="flex items-center gap-3">
                        <img 
                          src={`${TMDB_IMAGE_BASE_URL}/w92${provider.logo_path}`} 
                          alt={provider.provider_name}
                          className="w-8 h-8 rounded-lg"
                        />
                        <span className="text-white text-sm font-medium">{provider.provider_name} (Grátis)</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-8">
                {!videoKey && (
                  <section className="bg-zinc-900/50 p-8 rounded-3xl border border-zinc-800">
                    <div className="flex items-center gap-3 mb-6">
                      <Youtube className="w-6 h-6 text-red-600" />
                      <h2 className="text-xl font-bold text-white uppercase italic tracking-tighter">Onde procurar este clássico</h2>
                    </div>
                    <p className="text-zinc-400 text-sm mb-8 leading-relaxed">
                      Não encontramos o player direto para este filme, mas você pode encontrá-lo completo em um de nossos canais curados:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {YOUTUBE_CHANNELS.map((channel) => (
                        <button
                          key={channel.handle}
                          onClick={() => {
                            const query = encodeURIComponent(`${movie.title} ${new Date(movie.release_date).getFullYear()} filme completo ${channel.handle}`);
                            window.open(`https://www.youtube.com/results?search_query=${query}`, '_blank');
                          }}
                          className="flex items-center justify-between p-4 bg-zinc-800/50 hover:bg-zinc-700/50 rounded-xl transition-all group border border-zinc-700/50"
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-2 h-2 rounded-full ${channel.color.includes('bg-') ? channel.color : 'bg-red-600'}`} />
                            <span className="text-white font-bold text-sm uppercase tracking-widest">{channel.name}</span>
                          </div>
                          <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
                        </button>
                      ))}
                    </div>
                  </section>
                )}

                <section>
                  <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">Sinopse</h2>
                  <p className="text-zinc-400 text-lg leading-relaxed max-w-3xl">
                    {movie.overview}
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">Direção</h2>
                  <div className="flex flex-wrap gap-4">
                    {directors.map((director) => (
                      <span key={director.id} className="text-white text-lg font-medium">
                        {director.name}
                      </span>
                    ))}
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-white mb-6 uppercase tracking-widest">Elenco Principal</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
                    {cast.map((person) => (
                      <div key={person.id} className="group">
                        <div className="aspect-square rounded-xl overflow-hidden bg-zinc-900 mb-3 border border-zinc-800">
                          {person.profile_path ? (
                            <img
                              src={`${TMDB_IMAGE_BASE_URL}/w185${person.profile_path}`}
                              alt={person.name}
                              className="w-full h-full object-cover transition-transform group-hover:scale-110"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-zinc-700">
                              No Image
                            </div>
                          )}
                        </div>
                        <p className="text-white font-bold text-sm leading-tight">{person.name}</p>
                        <p className="text-zinc-500 text-xs">{person.character}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
