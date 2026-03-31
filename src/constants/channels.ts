export interface YouTubeChannel {
  name: string;
  url: string;
  handle: string;
  description: string;
  color: string;
  isSearchCard?: boolean;
}

export const YOUTUBE_CHANNELS: YouTubeChannel[] = [
  {
    name: "Acervo Cinema Brasileiro",
    url: "https://www.youtube.com/results?search_query=filmes+brasileiros+completos",
    handle: "@cinema_brasileiro",
    description: "Uma curadoria de filmes nacionais clássicos e contemporâneos disponíveis gratuitamente no YouTube.",
    color: "bg-green-600",
    isSearchCard: true
  },
  {
    name: "Cine Antiqua",
    url: "https://www.youtube.com/@cineantiqua",
    handle: "@cineantiqua",
    description: "Filmes clássicos dublados e legendados em alta qualidade.",
    color: "bg-zinc-800"
  },
  {
    name: "Cine Antiqua Black",
    url: "https://www.youtube.com/@cineantiquablack",
    handle: "@cineantiquablack",
    description: "O melhor do cinema clássico em preto e branco.",
    color: "bg-black border border-white/10"
  },
  {
    name: "Cine Antiqua Gold",
    url: "https://www.youtube.com/@cineantiquagold",
    handle: "@cineantiquagold",
    description: "Grandes épicos e produções luxuosas do cinema.",
    color: "bg-yellow-600"
  },
  {
    name: "Cine Antiqua Red",
    url: "https://www.youtube.com/@cineantiquared",
    handle: "@cineantiquared",
    description: "Suspense, terror e mistério clássico.",
    color: "bg-red-700"
  },
  {
    name: "ComunaFlix",
    url: "https://www.youtube.com/@ComunaFlix",
    handle: "@ComunaFlix",
    description: "Cinema político, social e histórico de todas as épocas.",
    color: "bg-red-600"
  },
  {
    name: "Mr. Filmes Antigos",
    url: "https://www.youtube.com/@Mrfilmesantigosback",
    handle: "@Mrfilmesantigosback",
    description: "Raridades e clássicos esquecidos do cinema mundial.",
    color: "bg-blue-800"
  },
  {
    name: "Cinemateca Brasileira",
    url: "https://www.youtube.com/@cinematecabrasileira",
    handle: "@cinematecabrasileira",
    description: "O maior acervo da produção audiovisual brasileira. Raridades e clássicos restaurados.",
    color: "bg-emerald-800"
  },
  {
    name: "Canal Brasil",
    url: "https://www.youtube.com/@canalbrasil",
    handle: "@canalbrasil",
    description: "O canal oficial do cinema brasileiro. Entrevistas, curtas e grandes clássicos nacionais.",
    color: "bg-indigo-900"
  }
];
