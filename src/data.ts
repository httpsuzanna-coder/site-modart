import { Brand, Show, Season } from './types';

const BRANDS: Brand[] = [
  {
    id: 'acne-studios',
    name: 'Acne Studios',
    description: 'Minimalisme suédois et coolitude contemporaine.',
    logo: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=400&h=400&fit=crop',
    founded: 1996,
    headquarters: 'Stockholm, Suède',
    currentDesigner: 'Jonny Johansson',
    timeline: [{ year: 1996, title: 'Jean Rouge', description: 'Lancement avec 100 paires de jeans à coutures rouges.', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80' }]
  },
  {
    id: 'alaia',
    name: 'Alaïa',
    description: 'Le sculpteur du corps féminin et maître de la maille.',
    logo: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop',
    founded: 1964,
    headquarters: 'Paris, France',
    currentDesigner: 'Pieter Mulier',
    timeline: [{ year: 1980, title: 'Bodycon', description: 'Azzedine Alaïa définit la silhouette des années 80.', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80' }]
  },
  {
    id: 'ami-paris',
    name: 'Ami Paris',
    description: 'Le chic parisien décontracté et amical.',
    logo: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=400&fit=crop',
    founded: 2011,
    headquarters: 'Paris, France',
    currentDesigner: 'Alexandre Mattiussi',
    timeline: [{ year: 2011, title: 'Lancement', description: 'Alexandre Mattiussi fonde AMI.', image: 'https://images.unsplash.com/photo-1520975916090-3105956dac55?w=800&q=80' }]
  },
  {
    id: 'balenciaga',
    name: 'Balenciaga',
    description: 'Innovation radicale et silhouettes architecturales.',
    logo: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=400&fit=crop',
    founded: 1919,
    headquarters: 'Paris, France',
    currentDesigner: 'Demna Gvasalia',
    timeline: [
      { year: 1919, title: 'San Sebastián', description: 'Cristóbal Balenciaga ouvre sa première maison.', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80' },
      { year: 1950, title: 'Volume', description: 'Révolution des silhouettes avec le sac "tonneau".', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80' },
      { year: 2015, title: 'Demna', description: 'Arrivée de Demna Gvasalia, redéfinissant le luxe moderne.', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80' },
    ]
  },
  {
    id: 'bottega-veneta',
    name: 'Bottega Veneta',
    description: 'L\'art de l\'Intrecciato et le luxe discret.',
    logo: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?w=400&h=400&fit=crop',
    founded: 1966,
    headquarters: 'Vicence, Italie',
    currentDesigner: 'Matthieu Blazy',
    timeline: [{ year: 1966, title: 'Intrecciato', description: 'Invention de la technique de tressage iconique.', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80' }]
  },
  {
    id: 'burberry',
    name: 'Burberry',
    description: 'L\'héritage britannique, le trench-coat et le tartan.',
    logo: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=400&fit=crop',
    founded: 1856,
    headquarters: 'Londres, UK',
    currentDesigner: 'Daniel Lee',
    timeline: [{ year: 1901, title: 'Trench', description: 'Le bureau de la guerre commande un manteau léger.', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80' }]
  },
  {
    id: 'casablanca',
    name: 'Casablanca',
    description: 'Luxe solaire, après-sport et imprimés vibrants.',
    logo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    founded: 2018,
    headquarters: 'Paris, France',
    currentDesigner: 'Charaf Tajer',
    timeline: [{ year: 2018, title: 'Débuts', description: 'Première collection présentée à Paris.', image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&q=80' }]
  },
  {
    id: 'celine',
    name: 'Celine',
    description: 'L\'élégance parisienne, du minimalisme de Philo au rock de Slimane.',
    logo: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop',
    founded: 1945,
    headquarters: 'Paris, France',
    currentDesigner: 'Hedi Slimane',
    timeline: [{ year: 1945, title: 'Chaussures', description: 'Céline Vipiana crée une marque de chaussures pour enfants.', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80' }]
  },
  {
    id: 'chanel',
    name: 'Chanel',
    description: 'La quintessence de l\'élégance française, fondée par Coco Chanel.',
    logo: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop',
    founded: 1910,
    headquarters: 'Paris, France',
    currentDesigner: 'Virginie Viard',
    timeline: [
      { year: 1910, title: 'L\'ouverture', description: 'Ouverture de la première boutique de chapeaux.', image: 'https://images.unsplash.com/photo-1520006403993-4740f0ad40e3?w=800&q=80' },
      { year: 1921, title: 'N°5', description: 'Lancement du parfum iconique Chanel N°5.', image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80' },
      { year: 1955, title: 'Le 2.55', description: 'Création du sac à main matelassé légendaire.', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80' },
      { year: 1983, title: 'L\'ère Lagerfeld', description: 'Karl Lagerfeld prend la direction artistique.', image: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=800&q=80' },
    ]
  },
  {
    id: 'chloe',
    name: 'Chloé',
    description: 'Féminité bohème, liberté et esprit romantique.',
    logo: 'https://images.unsplash.com/photo-1537832816519-689ad163238b?w=400&h=400&fit=crop',
    founded: 1952,
    headquarters: 'Paris, France',
    currentDesigner: 'Chemena Kamali',
    timeline: [{ year: 1952, title: 'Prêt-à-porter', description: 'Gaby Aghion invente le concept de prêt-à-porter de luxe.', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80' }]
  },
  {
    id: 'coperni',
    name: 'Coperni',
    description: 'Fusion de la technologie et de la couture futuriste.',
    logo: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=400&fit=crop',
    founded: 2013,
    headquarters: 'Paris, France',
    currentDesigner: 'Sébastien Meyer & Arnaud Vaillant',
    timeline: [{ year: 2022, title: 'Spray-on', description: 'Robe vaporisée en direct sur Bella Hadid.', image: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=800&q=80' }]
  },
  {
    id: 'courreges',
    name: 'Courrèges',
    description: 'L\'ère spatiale, le vinyle et l\'optimisme géométrique.',
    logo: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop',
    founded: 1961,
    headquarters: 'Paris, France',
    currentDesigner: 'Nicolas Di Felice',
    timeline: [{ year: 1964, title: 'Space Age', description: 'Lancement de la collection révolutionnaire "Space Age".', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80' }]
  },
  {
    id: 'diesel',
    name: 'Diesel',
    description: 'Denim subversif et provocation italienne.',
    logo: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=400&fit=crop',
    founded: 1978,
    headquarters: 'Breganze, Italie',
    currentDesigner: 'Glenn Martens',
    timeline: [{ year: 1978, title: 'Fondation', description: 'Renzo Rosso fonde Diesel.', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80' }]
  },
  {
    id: 'dior',
    name: 'Dior',
    description: 'L\'inventeur du "New Look", symbole de la féminité absolue.',
    logo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    founded: 1946,
    headquarters: 'Paris, France',
    currentDesigner: 'Maria Grazia Chiuri',
    timeline: [
      { year: 1947, title: 'New Look', description: 'Christian Dior révolutionne la mode d\'après-guerre.', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=80' },
    ]
  },
  {
    id: 'dolce-gabbana',
    name: 'Dolce & Gabbana',
    description: 'Glamour sicilien, dentelle noire et opulence baroque.',
    logo: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=400&h=400&fit=crop',
    founded: 1985,
    headquarters: 'Milan, Italie',
    currentDesigner: 'Domenico Dolce & Stefano Gabbana',
    timeline: [{ year: 1985, title: 'Débuts', description: 'Première collection présentée à Milan.', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80' }]
  },
  {
    id: 'dries-van-noten',
    name: 'Dries Van Noten',
    description: 'Maître des imprimés, des couleurs et de l\'élégance intellectuelle.',
    logo: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=400&fit=crop',
    founded: 1986,
    headquarters: 'Anvers, Belgique',
    currentDesigner: 'Dries Van Noten',
    timeline: [{ year: 1986, title: 'Six d\'Anvers', description: 'Dries fait partie des célèbres "Six d\'Anvers".', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80' }]
  },
  {
    id: 'fendi',
    name: 'Fendi',
    description: 'L\'excellence de la fourrure, du cuir et le sac Baguette.',
    logo: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop',
    founded: 1925,
    headquarters: 'Rome, Italie',
    currentDesigner: 'Kim Jones',
    timeline: [{ year: 1997, title: 'Baguette', description: 'Silvia Venturini Fendi crée le sac Baguette.', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80' }]
  },
  {
    id: 'ferragamo',
    name: 'Ferragamo',
    description: 'L\'artisanat de la chaussure et le glamour hollywoodien.',
    logo: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop',
    founded: 1927,
    headquarters: 'Florence, Italie',
    currentDesigner: 'Maximilian Davis',
    timeline: [{ year: 1927, title: 'Retour', description: 'Salvatore Ferragamo revient d\'Hollywood à Florence.', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80' }]
  },
  {
    id: 'givenchy',
    name: 'Givenchy',
    description: 'L\'aristocratie du style et l\'élégance décontractée.',
    logo: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=400&h=400&fit=crop',
    founded: 1952,
    headquarters: 'Paris, France',
    currentDesigner: 'Matthew M. Williams',
    timeline: [
      { year: 1952, title: 'Bettina', description: 'Hubert de Givenchy présente sa première collection.', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80' },
    ]
  },
  {
    id: 'gucci',
    name: 'Gucci',
    description: 'L\'artisanat florentin rencontre l\'extravagance contemporaine.',
    logo: 'https://images.unsplash.com/photo-1596460107916-430662021049?w=400&h=400&fit=crop',
    founded: 1921,
    headquarters: 'Florence, Italie',
    currentDesigner: 'Sabato De Sarno',
    timeline: [
      { year: 1921, title: 'Valises', description: 'Guccio Gucci ouvre sa boutique de maroquinerie.', image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?w=800&q=80' },
    ]
  },
  {
    id: 'hermes',
    name: 'Hermès',
    description: 'L\'excellence du cuir et l\'art de vivre à la française.',
    logo: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop',
    founded: 1837,
    headquarters: 'Paris, France',
    currentDesigner: 'Nadège Vanhee-Cybulski',
    timeline: [
      { year: 1837, title: 'Harnais', description: 'Thierry Hermès ouvre son atelier de harnais.', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=80' },
    ]
  },
  {
    id: 'isabel-marant',
    name: 'Isabel Marant',
    description: 'Le cool parisien, décontracté et rock\'n\'roll.',
    logo: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=400&h=400&fit=crop',
    founded: 1994,
    headquarters: 'Paris, France',
    currentDesigner: 'Isabel Marant',
    timeline: [{ year: 1994, title: 'Lancement', description: 'Première collection sous son propre nom.', image: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=800&q=80' }]
  },
  {
    id: 'issey-miyake',
    name: 'Issey Miyake',
    description: 'Plissés technologiques et design conceptuel japonais.',
    logo: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop',
    founded: 1970,
    headquarters: 'Tokyo, Japon',
    currentDesigner: 'Satoshi Kondo',
    timeline: [{ year: 1993, title: 'Pleats Please', description: 'Lancement de la ligne de plissés permanents.', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80' }]
  },
  {
    id: 'jacquemus',
    name: 'Jacquemus',
    description: 'Poésie provençale, minimalisme ludique et mini-sacs.',
    logo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    founded: 2009,
    headquarters: 'Paris, France',
    currentDesigner: 'Simon Porte Jacquemus',
    timeline: [{ year: 2019, title: 'Champs de Lavande', description: 'Défilé iconique dans les lavandes de Provence.', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80' }]
  },
  {
    id: 'jil-sander',
    name: 'Jil Sander',
    description: 'La reine du minimalisme et des coupes pures.',
    logo: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=400&fit=crop',
    founded: 1968,
    headquarters: 'Milan, Italie',
    currentDesigner: 'Lucie & Luke Meier',
    timeline: [{ year: 1968, title: 'Hambourg', description: 'Jil Sander ouvre sa première boutique.', image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80' }]
  },
  {
    id: 'kenzo',
    name: 'Kenzo',
    description: 'Fusion culturelle, jungle urbaine et imprimés tigres.',
    logo: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=400&fit=crop',
    founded: 1970,
    headquarters: 'Paris, France',
    currentDesigner: 'Nigo',
    timeline: [{ year: 1970, title: 'Jungle Jap', description: 'Kenzo Takada ouvre sa boutique à Paris.', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80' }]
  },
  {
    id: 'khaite',
    name: 'Khaite',
    description: 'Luxe new-yorkais moderne et essentiels raffinés.',
    logo: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=400&h=400&fit=crop',
    founded: 2016,
    headquarters: 'New York, USA',
    currentDesigner: 'Catherine Holstein',
    timeline: [{ year: 2016, title: 'Lancement', description: 'Catherine Holstein fonde KHAITE.', image: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=800&q=80' }]
  },
  {
    id: 'lanvin',
    name: 'Lanvin',
    description: 'La plus ancienne maison de couture française encore en activité.',
    logo: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=400&h=400&fit=crop',
    founded: 1889,
    headquarters: 'Paris, France',
    currentDesigner: 'Peter Copping',
    timeline: [{ year: 1889, title: 'Chapeaux', description: 'Jeanne Lanvin ouvre son atelier de modiste.', image: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=800&q=80' }]
  },
  {
    id: 'loewe',
    name: 'Loewe',
    description: 'L\'artisanat du cuir espagnol et le surréalisme moderne.',
    logo: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop',
    founded: 1846,
    headquarters: 'Madrid, Espagne',
    currentDesigner: 'Jonathan Anderson',
    timeline: [{ year: 1846, title: 'Atelier', description: 'Des artisans du cuir fondent un atelier à Madrid.', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80' }]
  },
  {
    id: 'louis-vuitton',
    name: 'Louis Vuitton',
    description: 'L\'art du voyage et le monogramme le plus célèbre au monde.',
    logo: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop',
    founded: 1854,
    headquarters: 'Paris, France',
    currentDesigner: 'Nicolas Ghesquière',
    timeline: [
      { year: 1854, title: 'Malle', description: 'Louis Vuitton invente la malle plate.', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80' },
    ]
  },
  {
    id: 'margiela',
    name: 'Maison Margiela',
    description: 'Déconstruction, anonymat et avant-garde conceptuelle.',
    logo: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=400&fit=crop',
    founded: 1988,
    headquarters: 'Paris, France',
    currentDesigner: 'John Galliano',
    timeline: [
      { year: 1988, title: 'Fondation', description: 'Martin Margiela et Jenny Meirens fondent la maison.', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80' },
    ]
  },
  {
    id: 'marine-serre',
    name: 'Marine Serre',
    description: 'Upcycling, futurisme et le croissant de lune iconique.',
    logo: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop',
    founded: 2017,
    headquarters: 'Paris, France',
    currentDesigner: 'Marine Serre',
    timeline: [{ year: 2017, title: 'LVMH Prize', description: 'Marine Serre remporte le prestigieux prix LVMH.', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80' }]
  },
  {
    id: 'max-mara',
    name: 'Max Mara',
    description: 'Le manteau camel parfait et le chic italien intemporel.',
    logo: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop',
    founded: 1951,
    headquarters: 'Reggio Emilia, Italie',
    currentDesigner: 'Ian Griffiths',
    timeline: [{ year: 1981, title: '101801', description: 'Création du manteau iconique 101801.', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80' }]
  },
  {
    id: 'mcqueen',
    name: 'Alexander McQueen',
    description: 'Théâtralité sombre et artisanat impeccable.',
    logo: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=400&h=400&fit=crop',
    founded: 1992,
    headquarters: 'Londres, UK',
    currentDesigner: 'Seán McGirr',
    timeline: [
      { year: 1992, title: 'Diplôme', description: 'Lee McQueen présente sa collection de fin d\'études.', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80' },
    ]
  },
  {
    id: 'miu-miu',
    name: 'Miu Miu',
    description: 'La petite sœur rebelle et intellectuelle de Prada.',
    logo: 'https://images.unsplash.com/photo-1566150905458-1bf1fd15dcb4?w=400&h=400&fit=crop',
    founded: 1993,
    headquarters: 'Milan, Italie',
    currentDesigner: 'Miuccia Prada',
    timeline: [{ year: 1993, title: 'Lancement', description: 'Miuccia Prada lance Miu Miu.', image: 'https://images.unsplash.com/photo-1566150905458-1bf1fd15dcb4?w=800&q=80' }]
  },
  {
    id: 'moschino',
    name: 'Moschino',
    description: 'Humour, surréalisme et pop culture italienne.',
    logo: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=400&fit=crop',
    founded: 1983,
    headquarters: 'Milan, Italie',
    currentDesigner: 'Adrian Appiolaza',
    timeline: [{ year: 1983, title: 'Débuts', description: 'Franco Moschino lance sa marque.', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80' }]
  },
  {
    id: 'mugler',
    name: 'Mugler',
    description: 'Hyper-féminité, silhouettes sculpturales et futurisme.',
    logo: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop',
    founded: 1973,
    headquarters: 'Paris, France',
    currentDesigner: 'Casey Cadwallader',
    timeline: [{ year: 1992, title: 'Angel', description: 'Lancement du parfum révolutionnaire Angel.', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80' }]
  },
  {
    id: 'off-white',
    name: 'Off-White',
    description: 'Le pont entre le streetwear et le luxe, fondé par Virgil Abloh.',
    logo: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=400&fit=crop',
    founded: 2012,
    headquarters: 'Milan, Italie',
    currentDesigner: 'Ib Kamara',
    timeline: [{ year: 2012, title: 'Pyrex', description: 'Virgil Abloh lance Pyrex Vision.', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80' }]
  },
  {
    id: 'paco-rabanne',
    name: 'Rabanne',
    description: 'Métallurgie de la mode et futurisme radical.',
    logo: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400&h=400&fit=crop',
    founded: 1966,
    headquarters: 'Paris, France',
    currentDesigner: 'Julien Dossena',
    timeline: [{ year: 1966, title: 'Inimportables', description: '12 robes en matériaux contemporains.', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=80' }]
  },
  {
    id: 'prada',
    name: 'Prada',
    description: 'Luxe intellectuel et minimalisme subversif.',
    logo: 'https://images.unsplash.com/photo-1566150905458-1bf1fd15dcb4?w=400&h=400&fit=crop',
    founded: 1913,
    headquarters: 'Milan, Italie',
    currentDesigner: 'Miuccia Prada & Raf Simons',
    timeline: [
      { year: 1913, title: 'Galleria', description: 'Mario Prada ouvre une boutique de luxe à Milan.', image: 'https://images.unsplash.com/photo-1591366232460-6f5853d3e8f1?w=800&q=80' },
    ]
  },
  {
    id: 'rick-owens',
    name: 'Rick Owens',
    description: 'Gothique brutaliste, silhouettes allongées et avant-garde sombre.',
    logo: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=400&fit=crop',
    founded: 1994,
    headquarters: 'Paris, France',
    currentDesigner: 'Rick Owens',
    timeline: [{ year: 1994, title: 'Lancement', description: 'Rick Owens fonde sa marque à Los Angeles.', image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80' }]
  },
  {
    id: 'sacai',
    name: 'Sacai',
    description: 'L\'art de l\'hybridation et de la déconstruction japonaise.',
    logo: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop',
    founded: 1999,
    headquarters: 'Tokyo, Japon',
    currentDesigner: 'Chitose Abe',
    timeline: [{ year: 1999, title: 'Lancement', description: 'Chitose Abe lance Sacai.', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80' }]
  },
  {
    id: 'saint-laurent',
    name: 'Saint Laurent',
    description: 'L\'esprit de la rive gauche, mêlant provocation et chic intemporel.',
    logo: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=400&h=400&fit=crop',
    founded: 1961,
    headquarters: 'Paris, France',
    currentDesigner: 'Anthony Vaccarello',
    timeline: [
      { year: 1961, title: 'Fondation', description: 'Yves Saint Laurent et Pierre Bergé fondent la maison.', image: 'https://images.unsplash.com/photo-1537832816519-689ad163238b?w=800&q=80' },
      { year: 1966, title: 'Le Smoking', description: 'Le premier tailleur-pantalon pour femme.', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80' },
    ]
  },
  {
    id: 'schiaparelli',
    name: 'Schiaparelli',
    description: 'Surréalisme, rose shocking et couture sculpturale.',
    logo: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400&h=400&fit=crop',
    founded: 1927,
    headquarters: 'Paris, France',
    currentDesigner: 'Daniel Roseberry',
    timeline: [{ year: 1937, title: 'Shocking', description: 'Lancement du parfum et de la couleur Rose Shocking.', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=80' }]
  },
  {
    id: 'stella-mccartney',
    name: 'Stella McCartney',
    description: 'Luxe éthique, sans cuir ni fourrure, et tailleurs impeccables.',
    logo: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=400&fit=crop',
    founded: 2001,
    headquarters: 'Londres, UK',
    currentDesigner: 'Stella McCartney',
    timeline: [{ year: 2001, title: 'Lancement', description: 'Stella McCartney lance sa maison éponyme.', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80' }]
  },
  {
    id: 'the-row',
    name: 'The Row',
    description: 'L\'apogée du "Quiet Luxury" et des matières exceptionnelles.',
    logo: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop',
    founded: 2006,
    headquarters: 'New York, USA',
    currentDesigner: 'Mary-Kate & Ashley Olsen',
    timeline: [{ year: 2006, title: 'T-shirt', description: 'La recherche du T-shirt parfait lance la marque.', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80' }]
  },
  {
    id: 'tom-ford',
    name: 'Tom Ford',
    description: 'Glamour provocateur, sensualité et luxe absolu.',
    logo: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=400&h=400&fit=crop',
    founded: 2005,
    headquarters: 'New York, USA',
    currentDesigner: 'Peter Hawkings',
    timeline: [{ year: 2005, title: 'Lancement', description: 'Tom Ford lance sa marque après Gucci.', image: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=800&q=80' }]
  },
  {
    id: 'valentino',
    name: 'Valentino',
    description: 'Le "Rouge Valentino" et la haute couture romantique.',
    logo: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=400&h=400&fit=crop',
    founded: 1960,
    headquarters: 'Rome, Italie',
    currentDesigner: 'Alessandro Michele',
    timeline: [
      { year: 1960, title: 'Rome', description: 'Valentino Garavani fonde sa maison à Rome.', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80' },
    ]
  },
  {
    id: 'versace',
    name: 'Versace',
    description: 'Glamour audacieux, imprimés baroques et méduse iconique.',
    logo: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=400&fit=crop',
    founded: 1978,
    headquarters: 'Milan, Italie',
    currentDesigner: 'Donatella Versace',
    timeline: [
      { year: 1978, title: 'Milan', description: 'Gianni Versace ouvre sa première boutique.', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80' },
    ]
  },
  {
    id: 'victoria-beckham',
    name: 'Victoria Beckham',
    description: 'Minimalisme moderne et silhouettes féminines sophistiquées.',
    logo: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=400&h=400&fit=crop',
    founded: 2008,
    headquarters: 'Londres, UK',
    currentDesigner: 'Victoria Beckham',
    timeline: [{ year: 2008, title: 'New York', description: 'Première collection de 10 robes présentée à NY.', image: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=800&q=80' }]
  },
  {
    id: 'patou',
    name: 'Patou',
    description: 'L\'élégance joyeuse et le chic parisien historique.',
    logo: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=400&fit=crop',
    founded: 1914,
    headquarters: 'Paris, France',
    currentDesigner: 'Guillaume Henry',
    timeline: [{ year: 1914, title: 'Jean Patou', description: 'Fondation de la maison par Jean Patou.', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80' }]
  },
  {
    id: 'rochas',
    name: 'Rochas',
    description: 'Féminité, jeunesse et élégance couture.',
    logo: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop',
    founded: 1925,
    headquarters: 'Paris, France',
    currentDesigner: 'Charles de Vilmorin',
    timeline: [{ year: 1925, title: 'Marcel Rochas', description: 'Fondation de la maison par Marcel Rochas.', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80' }]
  },
  {
    id: 'nina-ricci',
    name: 'Nina Ricci',
    description: 'Romantisme, féminité et poésie parisienne.',
    logo: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=400&h=400&fit=crop',
    founded: 1932,
    headquarters: 'Paris, France',
    currentDesigner: 'Harris Reed',
    timeline: [{ year: 1932, title: 'Fondation', description: 'Nina Ricci fonde sa maison de haute couture.', image: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=800&q=80' }]
  },
  {
    id: 'yohji-yamamoto',
    name: 'Yohji Yamamoto',
    description: 'Maître de la coupe, du noir et de l\'asymétrie poétique.',
    logo: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=400&fit=crop',
    founded: 1972,
    headquarters: 'Tokyo, Japon',
    currentDesigner: 'Yohji Yamamoto',
    timeline: [{ year: 1981, title: 'Paris', description: 'Premier défilé à Paris, choc esthétique.', image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80' }]
  },
  {
    id: 'comme-des-garcons',
    name: 'Comme des Garçons',
    description: 'L\'anti-mode radicale et la créativité sans limites de Rei Kawakubo.',
    logo: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop',
    founded: 1969,
    headquarters: 'Tokyo, Japon',
    currentDesigner: 'Rei Kawakubo',
    timeline: [{ year: 1981, title: 'Hiroshima Chic', description: 'Collection révolutionnaire à Paris.', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80' }]
  },
  {
    id: 'junya-watanabe',
    name: 'Junya Watanabe',
    description: 'Technicité, patchwork et réinterprétation des classiques.',
    logo: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=400&fit=crop',
    founded: 1992,
    headquarters: 'Tokyo, Japon',
    currentDesigner: 'Junya Watanabe',
    timeline: [{ year: 1992, title: 'Lancement', description: 'Junya Watanabe lance sa propre ligne sous CDG.', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80' }]
  },
  {
    id: 'undercover',
    name: 'Undercover',
    description: 'Punk, surréalisme et streetwear conceptuel japonais.',
    logo: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=400&fit=crop',
    founded: 1990,
    headquarters: 'Tokyo, Japon',
    currentDesigner: 'Jun Takahashi',
    timeline: [{ year: 1990, title: 'Fondation', description: 'Jun Takahashi fonde Undercover.', image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80' }]
  },
  {
    id: 'ann-demeulemeester',
    name: 'Ann Demeulemeester',
    description: 'Poésie rock, silhouettes allongées et romantisme sombre.',
    logo: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=400&h=400&fit=crop',
    founded: 1985,
    headquarters: 'Anvers, Belgique',
    currentDesigner: 'Stefano Gallici',
    timeline: [{ year: 1986, title: 'Six d\'Anvers', description: 'Ann fait partie des célèbres "Six d\'Anvers".', image: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=800&q=80' }]
  },
  {
    id: 'haider-ackermann',
    name: 'Haider Ackermann',
    description: 'Drapés magistraux, contrastes de matières et élégance nomade.',
    logo: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop',
    founded: 2003,
    headquarters: 'Paris, France',
    currentDesigner: 'Haider Ackermann',
    timeline: [{ year: 2003, title: 'Lancement', description: 'Première collection présentée à Paris.', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80' }]
  },
  {
    id: 'simone-rocha',
    name: 'Simone Rocha',
    description: 'Féminité subversive, perles et volumes romantiques.',
    logo: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=400&h=400&fit=crop',
    founded: 2010,
    headquarters: 'Londres, UK',
    currentDesigner: 'Simone Rocha',
    timeline: [{ year: 2010, title: 'Lancement', description: 'Simone Rocha lance sa marque à Londres.', image: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=800&q=80' }]
  },
  {
    id: 'jw-anderson',
    name: 'JW Anderson',
    description: 'Design conceptuel, jeux de genre et accessoires iconiques.',
    logo: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=400&fit=crop',
    founded: 2008,
    headquarters: 'Londres, UK',
    currentDesigner: 'Jonathan Anderson',
    timeline: [{ year: 2008, title: 'Lancement', description: 'Jonathan Anderson lance sa marque éponyme.', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80' }]
  },
  {
    id: 'y-project',
    name: 'Y/Project',
    description: 'Construction complexe, polyvalence et détournement des classiques.',
    logo: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop',
    founded: 2010,
    headquarters: 'Paris, France',
    currentDesigner: 'Glenn Martens',
    timeline: [{ year: 2013, title: 'Glenn Martens', description: 'Glenn Martens prend la direction artistique.', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80' }]
  },
  {
    id: 'jean-paul-gaultier',
    name: 'Jean Paul Gaultier',
    description: 'L\'enfant terrible de la mode, marinières et corsets.',
    logo: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=400&h=400&fit=crop',
    founded: 1976,
    headquarters: 'Paris, France',
    currentDesigner: 'Designers invités',
    timeline: [{ year: 1990, title: 'Blond Ambition', description: 'Création des costumes iconiques pour Madonna.', image: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=800&q=80' }]
  },
  {
    id: 'vivienne-westwood',
    name: 'Vivienne Westwood',
    description: 'Punk, activisme et romantisme historique britannique.',
    logo: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop',
    founded: 1971,
    headquarters: 'Londres, UK',
    currentDesigner: 'Andreas Kronthaler',
    timeline: [{ year: 1981, title: 'Pirate', description: 'Première collection de défilé "Pirate".', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80' }]
  },
  {
    id: 'marc-jacobs',
    name: 'Marc Jacobs',
    description: 'Éclectisme new-yorkais, grunge et luxe contemporain.',
    logo: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=400&h=400&fit=crop',
    founded: 1984,
    headquarters: 'New York, USA',
    currentDesigner: 'Marc Jacobs',
    timeline: [{ year: 1992, title: 'Grunge', description: 'Collection révolutionnaire pour Perry Ellis.', image: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=800&q=80' }]
  },
  {
    id: 'ralph-lauren',
    name: 'Ralph Lauren',
    description: 'Le rêve américain, l\'élégance preppy et le style Western.',
    logo: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop',
    founded: 1967,
    headquarters: 'New York, USA',
    currentDesigner: 'Ralph Lauren',
    timeline: [{ year: 1967, title: 'Cravates', description: 'Ralph Lauren lance sa ligne de cravates Polo.', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80' }]
  },
  {
    id: 'calvin-klein',
    name: 'Calvin Klein',
    description: 'Minimalisme pur, denim et campagnes iconiques.',
    logo: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=400&fit=crop',
    founded: 1968,
    headquarters: 'New York, USA',
    currentDesigner: 'Designers invités',
    timeline: [{ year: 1968, title: 'Manteaux', description: 'Calvin Klein fonde sa marque de manteaux.', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80' }]
  },
  {
    id: 'thom-browne',
    name: 'Thom Browne',
    description: 'Uniforme gris réinterprété, proportions audacieuses et théâtralité.',
    logo: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=400&fit=crop',
    founded: 2001,
    headquarters: 'New York, USA',
    currentDesigner: 'Thom Browne',
    timeline: [{ year: 2001, title: 'Costumes', description: 'Thom Browne lance sa ligne de costumes sur mesure.', image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80' }]
  },
  {
    id: 'lemaire',
    name: 'Lemaire',
    description: 'Élégance discrète, coupes impeccables et vestiaire intemporel.',
    logo: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=400&fit=crop',
    founded: 1991,
    headquarters: 'Paris, France',
    currentDesigner: 'Christophe Lemaire & Sarah-Linh Tran',
    timeline: [{ year: 1991, title: 'Lancement', description: 'Christophe Lemaire lance sa propre marque.', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80' }]
  },
  {
    id: 'apc',
    name: 'A.P.C.',
    description: 'Minimalisme parisien, denim brut et essentiels parfaits.',
    logo: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=400&fit=crop',
    founded: 1987,
    headquarters: 'Paris, France',
    currentDesigner: 'Jean Touitou',
    timeline: [{ year: 1987, title: 'Hiver 87', description: 'Lancement de la première collection.', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80' }]
  },
  {
    id: 'lacoste',
    name: 'Lacoste',
    description: 'L\'élégance sportive, le polo et le crocodile iconique.',
    logo: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=400&fit=crop',
    founded: 1933,
    headquarters: 'Paris, France',
    currentDesigner: 'Pelagia Kolotouros',
    timeline: [{ year: 1933, title: 'Le Polo', description: 'René Lacoste invente le polo L.12.12.', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80' }]
  },
  {
    id: 'moncler',
    name: 'Moncler',
    description: 'L\'excellence de la doudoune et le luxe alpin.',
    logo: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop',
    founded: 1952,
    headquarters: 'Milan, Italie',
    currentDesigner: 'Designers invités (Genius)',
    timeline: [{ year: 1952, title: 'Monestier', description: 'Fondation à Monestier-de-Clermont.', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80' }]
  },
  {
    id: 'bode',
    name: 'Bode',
    description: 'Artisanat nostalgique, textiles anciens et narration visuelle.',
    logo: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=400&h=400&fit=crop',
    founded: 2016,
    headquarters: 'New York, USA',
    currentDesigner: 'Emily Adams Bode Aujla',
    timeline: [{ year: 2016, title: 'Lancement', description: 'Emily Bode lance sa marque à New York.', image: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=800&q=80' }]
  },
  {
    id: 'aime-leon-dore',
    name: 'Aimé Leon Dore',
    description: 'Streetwear raffiné, esthétique Queens et collaborations iconiques.',
    logo: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=400&fit=crop',
    founded: 2014,
    headquarters: 'New York, USA',
    currentDesigner: 'Teddy Santis',
    timeline: [{ year: 2014, title: 'Lancement', description: 'Teddy Santis fonde ALD.', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80' }]
  },
  {
    id: 'stussy',
    name: 'Stüssy',
    description: 'L\'origine du streetwear moderne et la culture surf/skate.',
    logo: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=400&fit=crop',
    founded: 1980,
    headquarters: 'Laguna Beach, USA',
    currentDesigner: 'Designers invités',
    timeline: [{ year: 1980, title: 'Signature', description: 'Shawn Stüssy signe ses planches de surf.', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80' }]
  },
  {
    id: 'stone-island',
    name: 'Stone Island',
    description: 'Innovation textile, recherche de matériaux et culture technique.',
    logo: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop',
    founded: 1982,
    headquarters: 'Ravarino, Italie',
    currentDesigner: 'Designers invités',
    timeline: [{ year: 1982, title: 'Tela Stella', description: 'Lancement avec la matière Tela Stella.', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80' }]
  },
  {
    id: 'ambush',
    name: 'Ambush',
    description: 'Bijoux audacieux et prêt-à-porter futuriste de Tokyo.',
    logo: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop',
    founded: 2008,
    headquarters: 'Tokyo, Japon',
    currentDesigner: 'Yoon Ahn',
    timeline: [{ year: 2008, title: 'Bijoux', description: 'Yoon et Verbal lancent Ambush.', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80' }]
  },
  {
    id: 'fear-of-god',
    name: 'Fear of God',
    description: 'Luxe américain moderne, silhouettes amples et tons neutres.',
    logo: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=400&fit=crop',
    founded: 2013,
    headquarters: 'Los Angeles, USA',
    currentDesigner: 'Jerry Lorenzo',
    timeline: [{ year: 2013, title: 'Lancement', description: 'Jerry Lorenzo lance Fear of God.', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80' }]
  },
  {
    id: 'rhude',
    name: 'Rhude',
    description: 'Luxe décontracté, esthétique vintage et culture californienne.',
    logo: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=400&h=400&fit=crop',
    founded: 2015,
    headquarters: 'Los Angeles, USA',
    currentDesigner: 'Rhuigi Villaseñor',
    timeline: [{ year: 2015, title: 'Bandana', description: 'Le T-shirt bandana lance la marque.', image: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=800&q=80' }]
  },
  {
    id: 'palm-angels',
    name: 'Palm Angels',
    description: 'Culture skate de LA rencontrant le luxe italien.',
    logo: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=400&fit=crop',
    founded: 2015,
    headquarters: 'Milan, Italie',
    currentDesigner: 'Francesco Ragazzi',
    timeline: [{ year: 2015, title: 'Livre', description: 'Francesco Ragazzi publie son livre de photos.', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80' }]
  },
  {
    id: 'heron-preston',
    name: 'Heron Preston',
    description: 'Design utilitaire, durabilité et esthétique industrielle.',
    logo: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=400&fit=crop',
    founded: 2016,
    headquarters: 'New York, USA',
    currentDesigner: 'Heron Preston',
    timeline: [{ year: 2016, title: 'DSNY', description: 'Collaboration avec les services de propreté de NY.', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80' }]
  },
  {
    id: 'alyx',
    name: '1017 ALYX 9SM',
    description: 'Technicité, boucles iconiques et luxe industriel.',
    logo: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=400&fit=crop',
    founded: 2015,
    headquarters: 'Milan, Italie',
    currentDesigner: 'Matthew M. Williams',
    timeline: [{ year: 2015, title: 'Lancement', description: 'Matthew Williams lance ALYX.', image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80' }]
  },
  {
    id: 'proenza-schouler',
    name: 'Proenza Schouler',
    description: 'Luxe new-yorkais moderne et artisanat raffiné.',
    logo: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=400&h=400&fit=crop',
    founded: 2002,
    headquarters: 'New York, USA',
    currentDesigner: 'Jack McCollough & Lazaro Hernandez',
    timeline: [{ year: 2002, title: 'Thèse', description: 'Leur collection de fin d\'études est achetée par Barneys.', image: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=800&q=80' }]
  },
  {
    id: 'rodarte',
    name: 'Rodarte',
    description: 'Féminité onirique, artisanat complexe et narration artistique.',
    logo: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop',
    founded: 2005,
    headquarters: 'Los Angeles, USA',
    currentDesigner: 'Kate & Laura Mulleavy',
    timeline: [{ year: 2005, title: 'Lancement', description: 'Les sœurs Mulleavy lancent Rodarte.', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80' }]
  },
  {
    id: 'altuzarra',
    name: 'Altuzarra',
    description: 'Élégance sophistiquée, coupes féminines et héritage multiculturel.',
    logo: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=400&h=400&fit=crop',
    founded: 2008,
    headquarters: 'New York, USA',
    currentDesigner: 'Joseph Altuzarra',
    timeline: [{ year: 2008, title: 'Lancement', description: 'Joseph Altuzarra lance sa marque à New York.', image: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=800&q=80' }]
  },
  {
    id: 'brandon-maxwell',
    name: 'Brandon Maxwell',
    description: 'Glamour américain classique et coupes impeccables.',
    logo: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=400&h=400&fit=crop',
    founded: 2015,
    headquarters: 'New York, USA',
    currentDesigner: 'Brandon Maxwell',
    timeline: [{ year: 2015, title: 'Lancement', description: 'Brandon Maxwell lance sa marque éponyme.', image: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=800&q=80' }]
  },
  {
    id: 'tory-burch',
    name: 'Tory Burch',
    description: 'Style preppy-boho, élégance accessible et entrepreneuriat féminin.',
    logo: 'https://images.unsplash.com/photo-1566150905458-1bf1fd15dcb4?w=400&h=400&fit=crop',
    founded: 2004,
    headquarters: 'New York, USA',
    currentDesigner: 'Tory Burch',
    timeline: [{ year: 2004, title: 'Lancement', description: 'Tory Burch ouvre sa première boutique à Soho.', image: 'https://images.unsplash.com/photo-1566150905458-1bf1fd15dcb4?w=800&q=80' }]
  },
  {
    id: 'michael-kors',
    name: 'Michael Kors',
    description: 'Luxe jet-set, glamour américain et élégance intemporelle.',
    logo: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=400&h=400&fit=crop',
    founded: 1981,
    headquarters: 'New York, USA',
    currentDesigner: 'Michael Kors',
    timeline: [{ year: 1981, title: 'Lancement', description: 'Michael Kors lance sa ligne de prêt-à-porter.', image: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=800&q=80' }]
  },
  {
    id: 'oscar-de-la-renta',
    name: 'Oscar de la Renta',
    description: 'Élégance aristocratique, féminité et glamour des tapis rouges.',
    logo: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400&h=400&fit=crop',
    founded: 1965,
    headquarters: 'New York, USA',
    currentDesigner: 'Laura Kim & Fernando Garcia',
    timeline: [{ year: 1965, title: 'Lancement', description: 'Oscar de la Renta fonde sa maison éponyme.', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=80' }]
  },
  {
    id: 'carolina-herrera',
    name: 'Carolina Herrera',
    description: 'Élégance intemporelle, chic new-yorkais et féminité raffinée.',
    logo: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=400&h=400&fit=crop',
    founded: 1981,
    headquarters: 'New York, USA',
    currentDesigner: 'Wes Gordon',
    timeline: [{ year: 1981, title: 'Lancement', description: 'Carolina Herrera présente sa première collection.', image: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=800&q=80' }]
  },
  {
    id: 'vera-wang',
    name: 'Vera Wang',
    description: 'L\'excellence de la robe de mariée et le luxe contemporain.',
    logo: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop',
    founded: 1990,
    headquarters: 'New York, USA',
    currentDesigner: 'Vera Wang',
    timeline: [{ year: 1990, title: 'Mariage', description: 'Vera Wang ouvre son salon de mariage à New York.', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80' }]
  },
  {
    id: 'diane-von-furstenberg',
    name: 'Diane von Furstenberg',
    description: 'L\'inventrice de la wrap dress et le symbole de l\'indépendance féminine.',
    logo: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=400&h=400&fit=crop',
    founded: 1972,
    headquarters: 'New York, USA',
    currentDesigner: 'Designers invités',
    timeline: [{ year: 1974, title: 'Wrap Dress', description: 'Lancement de la robe portefeuille iconique.', image: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=800&q=80' }]
  },
  {
    id: 'agnes-b',
    name: 'agnès b.',
    description: 'Le chic parisien intemporel, simple et engagé.',
    logo: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=400&fit=crop',
    founded: 1975,
    headquarters: 'Paris, France',
    currentDesigner: 'Agnès Troublé',
    timeline: [{ year: 1975, title: 'Boutique', description: 'Ouverture de la première boutique rue du Jour.', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80' }]
  },
  {
    id: 'lemaire-paris',
    name: 'Lemaire',
    description: 'Minimalisme raffiné et coupes architecturales.',
    logo: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=400&fit=crop',
    founded: 1991,
    headquarters: 'Paris, France',
    currentDesigner: 'Christophe Lemaire',
    timeline: [{ year: 1991, title: 'Lancement', description: 'Christophe Lemaire lance sa marque.', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80' }]
  },
  {
    id: 'patou-paris',
    name: 'Patou',
    description: 'Élégance joyeuse et héritage couture.',
    logo: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop',
    founded: 1914,
    headquarters: 'Paris, France',
    currentDesigner: 'Guillaume Henry',
    timeline: [{ year: 1914, title: 'Fondation', description: 'Jean Patou fonde sa maison.', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80' }]
  },
  {
    id: 'rochas-paris',
    name: 'Rochas',
    description: 'Féminité et élégance parisienne.',
    logo: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=400&h=400&fit=crop',
    founded: 1925,
    headquarters: 'Paris, France',
    currentDesigner: 'Charles de Vilmorin',
    timeline: [{ year: 1925, title: 'Fondation', description: 'Marcel Rochas fonde sa maison.', image: 'https://images.unsplash.com/photo-1539109132314-347752418b30?w=800&q=80' }]
  },
  {
    id: 'nina-ricci-paris',
    name: 'Nina Ricci',
    description: 'Poésie et romantisme couture.',
    logo: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop',
    founded: 1932,
    headquarters: 'Paris, France',
    currentDesigner: 'Harris Reed',
    timeline: [{ year: 1932, title: 'Fondation', description: 'Nina Ricci fonde sa maison.', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80' }]
  }
];

const SEASONS: Season[] = ['Spring/Summer', 'Fall/Winter', 'Resort', 'Pre-Fall', 'Couture'];
const DESIGNERS = ['Virginie Viard', 'Demna Gvasalia', 'Anthony Vaccarello', 'Nicolas Ghesquière', 'Maria Grazia Chiuri', 'Pierpaolo Piccioli', 'Sabato De Sarno', 'Raf Simons', 'John Galliano', 'Donatella Versace'];
const LOCATIONS = ['Grand Palais, Paris', 'Place Vendôme, Paris', 'Trocadéro, Paris', 'Cour Carrée du Louvre, Paris', 'Milan', 'New York', 'Londres', 'Rome'];

export const generateShows = (count: number): Show[] => {
  const shows: Show[] = [];
  for (let i = 0; i < count; i++) {
    const brand = BRANDS[i % BRANDS.length];
    // Start from 1990 to cover historical archive
    const year = 1990 + Math.floor((i / count) * (2026 - 1990));
    const season = SEASONS[Math.floor(Math.random() * SEASONS.length)];
    const id = `${brand.id}-${year}-${season.toLowerCase().replace('/', '-')}-${i}`;
    
    shows.push({
      id,
      brandId: brand.id,
      brandName: brand.name,
      designer: DESIGNERS[Math.floor(Math.random() * DESIGNERS.length)],
      season,
      year,
      location: LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)],
      date: `${Math.floor(Math.random() * 28) + 1} Octobre ${year}`,
      coverImage: `https://images.unsplash.com/photo-${1500000000000 + i}?w=800&q=80&auto=format&fit=crop`,
      images: Array.from({ length: 12 }).map((_, j) => `https://images.unsplash.com/photo-${1510000000000 + i * 10 + j}?w=800&q=80&auto=format&fit=crop`),
      description: `Une exploration de la dualité entre tradition et modernité, mettant en avant des textures riches et des coupes architecturales.`,
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
      authenticity: {
        labelImage: `https://images.unsplash.com/photo-1544441893-675973e31985?w=400&h=400&fit=crop`,
        stitchingImage: `https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=400&fit=crop`,
        liningImage: `https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop`,
        description: `Pour cette collection spécifique de ${year}, les étiquettes présentent une typographie sérigraphiée sur soie noire. Les coutures intérieures sont finies à la main avec un point de surjet invisible.`,
        keyFeatures: [
          "Étiquette en soie noire avec logo brodé",
          "Numéro de série sur le revers de l'étiquette de composition",
          "Boutons gravés au laser avec le monogramme de la maison",
          "Doublure en jacquard de soie avec motif saisonnier"
        ]
      }
    });
  }
  return shows;
};

export const MOCK_SHOWS = generateShows(100);
export const MOCK_BRANDS = BRANDS;
