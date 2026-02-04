/**
 * Cartographie des acteurs français non étatiques de l'intelligence économique
 * Document réalisé par Augustin de Colnet - Février 2026
 * 
 * Précisions : cette cartographie n'a pas vocation à inclure les formations en IE 
 * (EGE, EEIE, Ihedn...), les acteurs régionaux, les CCI, ainsi que les cabinets d'IE 
 * (Adit, Forward...).
 */

export const data = {
  metadata: {
    title: "Cartographie des acteurs français non étatiques de l'IE",
    author: "Augustin de Colnet",
    date: "Février 2026",
    version: "2.0",
    totalActors: 27,
    totalCategories: 5
  },
  categories: [
    {
      id: 'media',
      name: 'Médias / Presse spécialisée / Blogs',
      shortName: 'Médias & Presse',
      color: '#00D4AA',
      icon: '📰',
      entities: [
        {
          id: 'indigo',
          name: 'Indigo Publications',
          description: 'Spécialisés dans l\'information à forte valeur ajoutée, nous nous adressons en français et en anglais à un public international exigeant.',
          employees: '93 personnes',
          president: 'Quentin Botbol',
          year: '1981',
          website: 'https://www.indigo.fr/',
          publications: ['Intelligence Online', 'La Lettre']
        },
        {
          id: 'intelligence-online',
          name: 'Intelligence Online',
          description: 'Publication numérique consacrée aux services de renseignement d\'État, aux questions d\'intelligence économique et aux évolutions technologiques dans le domaine du renseignement.',
          employees: '16 personnes',
          president: 'Antoine Izambard (rédacteur en chef)',
          year: '1981 (repris en 1989)',
          website: 'https://www.intelligenceonline.fr/',
          parent: 'Indigo Publications'
        },
        {
          id: 'la-lettre',
          name: 'La Lettre',
          description: 'Quotidien d\'enquête numérique sur la politique, les entreprises et les médias en France. Décrypte les réseaux de pouvoir et dévoile les coulisses.',
          employees: '15 personnes',
          president: 'Octave Bonnaud (rédacteur en chef)',
          year: '1978 (repris en 2007)',
          website: 'https://www.lalettre.fr/fr',
          parent: 'Indigo Publications'
        },
        {
          id: 'souveraine-tech',
          name: 'Souveraine Tech',
          description: 'Couvre l\'actualité quotidienne des enjeux et des acteurs de la souveraineté technologique.',
          employees: '2 personnes',
          president: 'Bertrand Leblanc-Barbedienne',
          year: 'Avril 2020',
          website: 'https://souveraine.tech/',
          social: 'LinkedIn : 43k | X : 23,6k',
          note: 'Bientôt une SAS avec deux entreprises associées'
        },
        {
          id: 'portail-ie',
          name: 'Portail de l\'IE',
          description: 'Base de connaissance la plus fournie en IE, média traitant et diffusant l\'actualité en continu, offrant une veille en temps réel au cœur des événements de l\'IE française.',
          employees: 'Une vingtaine de personnes',
          president: 'Maxime Mercier',
          year: '2010',
          website: 'https://www.portail-ie.fr/',
          social: 'LinkedIn : 30k | X : 11,6k'
        },
        {
          id: 'veillemag',
          name: 'Veille Magazine',
          description: 'Titre de presse indépendant consacré à la maîtrise stratégique de l\'information et des connaissances.',
          employees: 'Non communiqué',
          president: 'Jacqueline Sala',
          year: '1996',
          website: 'https://www.veillemag.com/'
        },
        {
          id: 'france24',
          name: 'France 24 - Aux avant-postes',
          description: 'Émission de débat entre entrepreneurs, chercheurs, experts et ONG sur la guerre et l\'intelligence économique (20 min) + livre de la semaine (6 min).',
          employees: '1 personne (contenu rédactionnel)',
          president: 'Ali Laïdi',
          year: 'Septembre 2025',
          website: 'https://www.france24.com/fr/émissions/aux-avant-postes/',
          note: 'Ex-L\'Entretien de l\'intelligence économique (2006-août 2025)'
        },
        {
          id: 'r2ie',
          name: 'R2IE',
          description: 'Revue internationale d\'intelligence économique - Publication de travaux scientifiques de haut niveau dans les champs de l\'IE française et internationale.',
          employees: '40 personnes (coordination, comités)',
          president: 'Christian Marcon (professeur, IAE Poitiers)',
          year: '2009',
          website: 'https://www.r2ie.org/',
          note: 'Création d\'un comité professionnel en cours'
        },
        {
          id: 'les-echos',
          name: 'Les Echos - Anne Drif',
          description: 'Journaliste spécialisée IE : fusions-acquisitions, contrôle des investissements étrangers, sécurité économique, restructurations, private equity, banques d\'investissement.',
          employees: 'Journaliste dédiée',
          president: 'Anne Drif',
          year: 'Plus de 20 ans d\'expérience',
          website: 'https://www.lesechos.fr/'
        }
      ]
    },
    {
      id: 'federations',
      name: 'Fédérations / Associations professionnelles',
      shortName: 'Fédérations professionnelles',
      color: '#FF6B9D',
      icon: '🏛️',
      entities: [
        {
          id: 'synfie',
          name: 'Synfie',
          description: 'Syndicat professionnel regroupant les différents acteurs français de l\'intelligence économique. Fédère, représente et promeut les métiers liés à l\'IE en France.',
          employees: 'Environ 140 adhérents',
          president: 'François Jeanne-Beylot',
          vicePresident: 'Elysabeth Benali-Léonard',
          year: '14 décembre 2010',
          website: 'https://synfie.fr/qui-sommes-nous/'
        },
        {
          id: 'cdse-ie',
          name: 'Commission IE du CDSE',
          description: 'Échanges sur le recueil, l\'exploitation et la protection de l\'information stratégique et les modalités de mise en œuvre au sein des entreprises.',
          employees: 'Une trentaine de membres actifs',
          president: 'En cours de changement',
          year: '2006-2007 (CDSE créé en 1995)',
          website: 'https://cdse.fr/le-cdse/commissions-et-groupes-de-travail/'
        },
        {
          id: 'medef-souv',
          name: 'Commission souveraineté Medef',
          description: 'Renforcement de la souveraineté française et européenne, autonomie des entreprises et filières, compétitivité, technologies et marchés innovants.',
          employees: '190 personnes',
          president: 'Martine Marandel',
          year: 'Février 2019',
          website: 'medef.com'
        },
        {
          id: 'cisp-3af',
          name: 'CISP - 3AF',
          description: 'Facilite le partage d\'expériences en IE : veille, collecte, analyse de données stratégiques, production et protection des connaissances. Organise le Forum européen IES.',
          employees: 'Environ 70 membres',
          president: 'Pierre Wroblewski',
          year: '1983',
          website: 'https://www.3af.fr/fr/groupe/intelligence-strategique-et-prospective-cisp-40'
        },
        {
          id: 'eden-ie',
          name: 'Commission IE Eden Cluster',
          description: 'Rassemble les membres autour de la veille stratégique, Osint et IE offensive. Protection de l\'information sensible et cartographie des menaces concurrentielles.',
          employees: 'Non communiqué',
          president: 'Non communiqué',
          year: 'Non communiqué',
          website: 'https://www.edencluster.com/commissions/intelligence-économique'
        },
        {
          id: 'onarp-ie',
          name: 'Onarp - Département IE',
          description: 'Premier réseau français dédié à la synergie ARP, Osint et IE. Maillage national et européen de plus de 300 professionnels pour anticiper les risques et protéger les entreprises.',
          employees: '313 membres professionnels',
          president: 'Olivier G. & Carole Frémy (direction)',
          contact: 'Emeline Strentz Zakharov (responsable IE)',
          year: '2021',
          website: 'https://onarp.org'
        }
      ]
    },
    {
      id: 'alumni',
      name: 'Associations d\'anciens auditeurs',
      shortName: 'Anciens auditeurs',
      color: '#FFB84D',
      icon: '🎓',
      entities: [
        {
          id: 'aaie-ihedn',
          name: 'AAIE-Ihedn',
          description: 'Association des auditeurs en intelligence économique. Réseau de praticiens, dirigeants, fonctionnaires développant des pôles de compétence et d\'expertise en IE.',
          employees: '300 personnes (à jour de cotisation)',
          president: 'Guillaume Stevens Chadelas',
          year: '1999',
          website: 'https://auditeurs-ihedn-ies.org/'
        },
        {
          id: 'jeunes-ihedn',
          name: 'Comité risques et IE - Jeunes Ihedn',
          description: 'Analyse l\'organisation des entreprises et institutions pour anticiper les risques et crises en France et à l\'international.',
          employees: 'Environ 120 personnes (moyenne 5 ans)',
          president: 'Lorène Duchet',
          year: '2004 (association fondée en 1996)',
          website: 'https://www.jeunes-ihedn.org/comites/risques-intelligence-economique/'
        },
        {
          id: 'ihemi-peie',
          name: 'Commission PE IE - Ihemi',
          description: 'Commission "Protection des entreprises et intelligence économique" pour faire perdurer l\'enseignement de l\'Ihemi et participer à son rayonnement.',
          employees: 'Une cinquantaine d\'inscrits aux réunions',
          president: 'Jérôme Bondu (responsable)',
          year: '1990',
          website: 'https://www.ana-sj.fr/'
        },
        {
          id: 'hec-ie',
          name: 'Club IE HEC Alumni',
          description: 'Espace stratégique de réflexion, veille et influence à la croisée de la souveraineté, compétitivité et éthique. Vulgarise l\'IE auprès des 80 000 alumni HEC.',
          employees: '1 100 adhérents',
          president: 'Jean Sanchez',
          year: 'Début des années 2000 (relance sept. 2025)',
          website: 'Inexistant',
          founders: 'Alain Juillet et Jean-Michel Icard'
        }
      ]
    },
    {
      id: 'thinktanks',
      name: 'Think tanks',
      shortName: 'Think tanks',
      color: '#A855F7',
      icon: '💡',
      entities: [
        {
          id: 'cercle-k2',
          name: 'Groupe IE & RSE - Cercle K2',
          description: 'Espaces de rencontre et de dialogue entre professionnels. Cercle pluridisciplinaire (50+ professions, 2 000+ membres), intergénérationnel et international (30+ pays).',
          employees: '8 personnes (groupe IE & RSE)',
          president: 'Jean-Claude Javillier',
          year: '2013',
          website: 'https://cercle-k2.fr/pt/groupes-k2/intelligence-economique-et-responabilite-sociale-d-entreprise'
        },
        {
          id: 'choiseul-souv',
          name: 'Choiseul Souveraineté',
          description: 'Plateforme dédiée aux enjeux de souveraineté et résilience. Identifie et promeut des mesures pragmatiques pour l\'autonomie stratégique France/Europe.',
          employees: 'Une trentaine d\'entreprises sponsors',
          president: 'Non communiqué',
          year: 'Janvier 2022',
          website: 'choiseul.info/nos-plateformes-et-evenements/choiseul-souverainete/'
        }
      ]
    },
    {
      id: 'ecosystems',
      name: 'Autres écosystèmes de l\'IE',
      shortName: 'Écosystèmes IE',
      color: '#3B82F6',
      icon: '🌐',
      entities: [
        {
          id: 'cr451',
          name: 'Centre de recherche 451',
          description: 'Centre de recherche appliquée consacré à la guerre de l\'information et économique. Développe des grilles de lecture et produit de la connaissance à partir de cas concrets.',
          employees: '15 personnes',
          president: 'Christian Harbulot',
          year: 'Janvier 2022',
          website: 'https://cr451.fr/'
        },
        {
          id: 'academie-ie',
          name: 'Académie de l\'IE',
          description: 'Fondée pour dire et distinguer l\'excellence en IE. Organise débats et échanges sur l\'intelligence technologique, souveraineté, géopolitique, éthique, sécurité globale.',
          employees: '56 personnes',
          president: 'Philippe Clerc',
          vicePresident: 'Mounir Rochdi',
          year: '1993',
          website: 'https://www.academie-intelligence-economique.org/',
          founder: 'Robert Guillaumot'
        },
        {
          id: 'oief',
          name: 'OIEF',
          description: 'Observatoire de l\'IE français. Détecte les menaces sur entreprises et technologies stratégiques françaises, alerte les pouvoirs publics.',
          employees: '11 experts',
          president: 'Alexandre Medvedowsky',
          year: '2019',
          website: 'https://oief.fr/',
          note: 'Structure devenue association indépendante du Synfie'
        },
        {
          id: 'epge',
          name: 'EPGE',
          description: 'École de pensée sur la guerre économique. Analyse les rapports de force économique avec lucidité, penser autrement l\'hyper-concurrence mondiale.',
          employees: '11 personnes (dont 5 fondateurs)',
          president: 'Arnaud de Morgny',
          year: '2019',
          website: 'https://www.epge.fr/qui-sommes-nous-2/'
        },
        {
          id: 'collectif-reconstruire',
          name: 'Collectif Reconstruire',
          description: 'Citoyens, salariés d\'anciens groupes (Alstom, Alcatel, Technip), experts IE, chercheurs, économistes alertant sur la désindustrialisation française.',
          employees: '12 personnes',
          president: 'Maxime Renahy',
          year: 'Octobre 2021',
          website: 'https://www.collectif-reconstruire.fr/',
          note: 'Lancement d\'un fonds Made in France avec Natixis'
        },
        {
          id: 'aifie',
          name: 'Aifie',
          description: 'Association internationale francophone d\'IE. Promeut l\'IE francophone par la recherche, formation et prospective. Anime un réseau d\'experts et praticiens.',
          employees: '32 personnes',
          president: 'Philippe Clerc',
          vicePresident: 'Mounir Rochdi',
          year: '2008',
          website: 'https://www.aifie.org/Missions-et-Objectifs.html'
        },
        {
          id: 'iesf-ie',
          name: 'Comité IES - IESF',
          description: 'Comité intelligence économique et stratégique. Études sur le management, l\'ingénieur et l\'entreprise avec le regard de l\'IE. Sensibilisation des PME.',
          employees: '15 personnes',
          president: 'Jean Goursaud',
          year: '2012',
          website: 'https://www.iesf.fr/752_p_43175/comite-intelligence-economique-et-strategique.html'
        }
      ]
    }
  ]
};

export default data;
