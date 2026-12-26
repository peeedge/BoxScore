import { puzzle, wiki } from "./builders";

export const PUZZLES_131_140 = [
  puzzle(131, {
    scout: {
      clue: "Born in Yugoslavia, she hit both her forehand and her backhand with two hands and won eight Grand Slam singles titles before turning 20.",
      answer: "Monica Seles",
      wrong: ["Arantxa Sánchez Vicario", "Jennifer Capriati", "Gabriela Sabatini"],
      explanation: "Monica Seles won her first Grand Slam at the 1990 French Open, at age 16, and added a ninth major title in 1996.",
      sources: [wiki("Monica_Seles")],
    },
    teammates: {
      athletes: ["A'ja Wilson", "Kelsey Plum"],
      answer: "Las Vegas Aces",
      wrong: ["Los Angeles Sparks", "New York Liberty", "Chicago Sky"],
      explanation: "Wilson and Plum won the 2022 and 2023 WNBA titles together with the Las Vegas Aces. Plum joined the Sparks in 2025.",
      sources: [wiki("Las_Vegas_Aces")],
    },
    replay: {
      clue: "In the quarterfinal shootout against England at Euro 2012, an Italian midfielder calmly chips his penalty down the middle of the goal, wrong-footing Joe Hart.",
      answer: "Andrea Pirlo",
      wrong: ["Alessandro Del Piero", "Daniele De Rossi", "Mario Balotelli"],
      explanation: "Andrea Pirlo's Panenka helped Italy win the shootout and reach the semifinals.",
      sources: [wiki("UEFA_Euro_2012_knockout_stage"), wiki("Andrea_Pirlo")],
    },
    timeline: {
      events: [
        ["The first NBA All-Star Game is played", 1951],
        ["The first MLB All-Star Game is played", 1933],
        ["The NFL adopts the two-point conversion", 1994],
        ["The NHL introduces the shootout to decide tied games", 2005],
      ],
      sources: [wiki("1951_NBA_All-Star_Game"), wiki("1933_Major_League_Baseball_All-Star_Game"), wiki("Two-point_conversion"), wiki("Shootout_(ice_hockey)")],
    },
    overtime: {
      prompt: "Which country hosted the 2022 men's FIFA World Cup, the first edition played in November and December?",
      answer: "Qatar",
      wrong: ["Russia", "Saudi Arabia", "United Arab Emirates"],
      explanation: "Qatar hosted the 2022 tournament, moving it to the cooler months of the year; Argentina won the final.",
      sources: [wiki("2022_FIFA_World_Cup")],
    },
  }),

  puzzle(132, {
    scout: {
      clue: "A 7-footer from Würzburg, Germany, he made the one-legged fadeaway his signature shot and spent all 21 of his NBA seasons with the same franchise.",
      answer: "Dirk Nowitzki",
      wrong: ["Pau Gasol", "Kevin Garnett", "Tim Duncan"],
      explanation: "Dirk Nowitzki played his entire career for the Dallas Mavericks and was named NBA MVP in 2007.",
      sources: [wiki("Dirk_Nowitzki")],
    },
    teammates: {
      athletes: ["Drew Brees", "Marques Colston"],
      answer: "New Orleans Saints",
      wrong: ["San Diego Chargers", "Atlanta Falcons", "Carolina Panthers"],
      explanation: "Brees and Colston played 11 seasons together for the New Orleans Saints. Brees began his career with the Chargers, while Colston spent his whole career in New Orleans.",
      sources: [wiki("Marques_Colston")],
    },
    replay: {
      clue: "In Game 1 of the 2012 World Series, a San Francisco third baseman homers three times against Detroit, twice off Justin Verlander.",
      answer: "Pablo Sandoval",
      wrong: ["Buster Posey", "Hunter Pence", "Madison Bumgarner"],
      explanation: "Pablo Sandoval went on to be named MVP as the Giants swept the Tigers.",
      sources: [wiki("2012_World_Series"), wiki("Pablo_Sandoval")],
    },
    timeline: {
      events: [
        ["The first Open Championship is played at Prestwick", 1860],
        ["The LPGA is founded", 1950],
        ["Charlie Sifford becomes the first Black player to receive a PGA Tour card", 1961],
        ["Golf returns to the Olympics after a 112-year absence", 2016],
      ],
      sources: [wiki("1860_Open_Championship"), wiki("LPGA_Tour"), wiki("Charlie_Sifford"), wiki("Golf_at_the_2016_Summer_Olympics")],
    },
    overtime: {
      prompt: "Which underhand free-throw shooter was named MVP of the 1975 NBA Finals after leading Golden State past Washington?",
      answer: "Rick Barry",
      wrong: ["Pete Maravich", "Bob McAdoo", "George Gervin"],
      explanation: "Rick Barry averaged 29.5 points in the series as the Warriors swept the Bullets.",
      sources: [wiki("1975_NBA_Finals")],
    },
  }),

  puzzle(133, {
    scout: {
      clue: "Known for his energetic pregame dance, this linebacker from the University of Miami won NFL Defensive Player of the Year twice during a 17-season career in Baltimore.",
      answer: "Ray Lewis",
      wrong: ["Brian Urlacher", "Junior Seau", "Derrick Brooks"],
      explanation: "Ray Lewis won Defensive Player of the Year in 2000 and 2003 with the Ravens.",
      sources: [wiki("Ray_Lewis")],
    },
    teammates: {
      athletes: ["John Wall", "Bradley Beal"],
      answer: "Washington Wizards",
      wrong: ["Houston Rockets", "Phoenix Suns", "Miami Heat"],
      explanation: "Wall and Beal formed the backcourt of the Washington Wizards from 2012 to 2019. Wall later played for Houston, and Beal later joined Phoenix.",
      sources: [wiki("Washington_Wizards")],
    },
    replay: {
      clue: "A British teenager enters the 2021 US Open through qualifying and wins the whole tournament without dropping a set.",
      answer: "Emma Raducanu",
      wrong: ["Ashleigh Barty", "Leylah Fernandez", "Bianca Andreescu"],
      explanation: "Emma Raducanu beat Leylah Fernandez in the final, becoming the first qualifier to win a Grand Slam singles title.",
      sources: [wiki("Emma_Raducanu"), wiki("2021_US_Open_–_Women's_singles")],
    },
    timeline: {
      events: [
        ["The first Boat Race is held between Oxford and Cambridge", 1829],
        ["The first Melbourne Cup is run", 1861],
        ["Seabiscuit beats War Admiral in a famous match race", 1938],
        ["Red Rum wins a record third Grand National", 1977],
      ],
      sources: [wiki("The_Boat_Race"), wiki("Melbourne_Cup"), wiki("Seabiscuit"), wiki("Red_Rum")],
    },
    overtime: {
      prompt: "Which country beat defending champion France 1–0 in the opening match of the 2002 World Cup?",
      answer: "Senegal",
      wrong: ["Cameroon", "Nigeria", "South Korea"],
      explanation: "Senegal won on its World Cup debut, with Papa Bouba Diop scoring the only goal.",
      sources: [wiki("2002_FIFA_World_Cup_Group_A")],
    },
  }),

  puzzle(134, {
    scout: {
      clue: "Often sporting pink hair, this winger spent most of her club career in Seattle and won the 2019 Ballon d'Or Féminin while campaigning for equal pay for the U.S. national team.",
      answer: "Megan Rapinoe",
      wrong: ["Carli Lloyd", "Alex Morgan", "Tobin Heath"],
      explanation: "Megan Rapinoe was also named FIFA Women's Player of the Year in 2019, after helping the United States win the World Cup.",
      sources: [wiki("Megan_Rapinoe")],
    },
    teammates: {
      athletes: ["Pat LaFontaine", "Alexander Mogilny"],
      answer: "Buffalo Sabres",
      wrong: ["New York Islanders", "New York Rangers", "Toronto Maple Leafs"],
      explanation: "LaFontaine and Mogilny starred together for the Buffalo Sabres in the early 1990s. LaFontaine also played for the Islanders and Rangers, and Mogilny later joined Toronto.",
      sources: [wiki("Buffalo_Sabres")],
    },
    replay: {
      clue: "In a December 1975 playoff game, a Dallas receiver catches a long, desperate pass from Roger Staubach to beat Minnesota, giving rise to the term 'Hail Mary' in football.",
      answer: "Drew Pearson",
      wrong: ["Lance Alworth", "Tony Hill", "Bob Hayes"],
      explanation: "Drew Pearson's 50-yard touchdown reception won the game 17–14 for the Cowboys.",
      sources: [wiki("Hail_Mary_pass#Origin_of_the_term"), wiki("Drew_Pearson_(American_football)")],
    },
    timeline: {
      events: [
        ["The first Olympic torch relay is held", 1936],
        ["The International Olympic Committee is founded", 1894],
        ["The first Refugee Olympic Team competes", 2016],
        ["The Soviet Union makes its Summer Olympic debut", 1952],
      ],
      sources: [wiki("Olympic_flame"), wiki("International_Olympic_Committee"), wiki("Refugee_Olympic_Team"), wiki("Soviet_Union_at_the_1952_Summer_Olympics")],
    },
    overtime: {
      prompt: "Which French player won six Wimbledon singles titles between 1919 and 1925?",
      answer: "Suzanne Lenglen",
      wrong: ["Helen Wills", "Margaret Smith Court", "Doris Hart"],
      explanation: "Suzanne Lenglen won six Wimbledon singles championships before turning professional in 1926.",
      sources: [wiki("Suzanne_Lenglen")],
    },
  }),

  puzzle(135, {
    scout: {
      clue: "Nicknamed the 'Black Knight' for his habit of dressing all in black, this South African became the first non-American golfer to win all four major championships.",
      answer: "Gary Player",
      wrong: ["Bobby Locke", "Ernie Els", "Peter Thomson"],
      explanation: "Gary Player completed the career Grand Slam at the 1965 U.S. Open and finished with nine major titles.",
      sources: [wiki("Gary_Player")],
    },
    teammates: {
      athletes: ["Stuart Pearce", "Roy Keane"],
      answer: "Nottingham Forest",
      wrong: ["Manchester United", "Newcastle United", "West Ham United"],
      explanation: "Pearce and Keane played together for Nottingham Forest under Brian Clough. Keane left for Manchester United in 1993, while Pearce later played for Newcastle and West Ham.",
      sources: [wiki("Nottingham_Forest_F.C.")],
    },
    replay: {
      clue: "At the 1991 Brazilian Grand Prix, a home favorite's gearbox fails, leaving him stuck in sixth gear; he wrestles the car through the final laps to win and has to be lifted from the cockpit.",
      answer: "Ayrton Senna",
      wrong: ["Nelson Piquet", "Alain Prost", "Nigel Mansell"],
      explanation: "Ayrton Senna's victory at Interlagos was his first in his home Grand Prix.",
      sources: [wiki("1991_Brazilian_Grand_Prix")],
    },
    timeline: {
      events: [
        ["The first Copa América is held", 1916],
        ["The first Africa Cup of Nations is held", 1957],
        ["The United States upsets England at the World Cup", 1950],
        ["Cameroon beats defending champion Argentina in a World Cup opener", 1990],
      ],
      sources: [wiki("1916_South_American_Championship"), wiki("1957_African_Cup_of_Nations"), wiki("United_States_v_England_(1950_FIFA_World_Cup)"), wiki("1990_FIFA_World_Cup_Group_B")],
    },
    overtime: {
      prompt: "Which team became the first to win a Super Bowl played in its own home stadium?",
      answer: "Tampa Bay Buccaneers",
      wrong: ["Los Angeles Rams", "Miami Dolphins", "Arizona Cardinals"],
      explanation: "The Tampa Bay Buccaneers beat the Kansas City Chiefs in Super Bowl LV at Raymond James Stadium in February 2021.",
      sources: [wiki("Super_Bowl_LV")],
    },
  }),

  puzzle(136, {
    scout: {
      clue: "In 1986 he became the first American to win the Tour de France; after nearly dying in an accidental shooting on a hunting trip, he returned to win the race twice more.",
      answer: "Greg LeMond",
      wrong: ["Bernard Hinault", "Laurent Fignon", "Andy Hampsten"],
      explanation: "Greg LeMond was shot in 1987 and won the Tour again in 1989 and 1990.",
      sources: [wiki("Greg_LeMond")],
    },
    teammates: {
      athletes: ["Josh Gibson", "Buck Leonard"],
      answer: "Homestead Grays",
      wrong: ["Kansas City Monarchs", "Birmingham Black Barons", "Chicago American Giants"],
      explanation: "Gibson and Leonard formed a feared middle of the order for the Homestead Grays, often compared with Babe Ruth and Lou Gehrig. Gibson also played for the Pittsburgh Crawfords.",
      sources: [wiki("Homestead_Grays")],
    },
    replay: {
      clue: "At the 2014 Sochi Olympics, a Canadian forward ties the women's hockey final against the United States with 55 seconds left in regulation, then scores the winner in overtime.",
      answer: "Marie-Philip Poulin",
      wrong: ["Hayley Wickenheiser", "Caroline Ouellette", "Meghan Agosta"],
      explanation: "Marie-Philip Poulin had also scored both Canadian goals in the 2010 Olympic final, earning the nickname 'Captain Clutch'.",
      sources: [wiki("Marie-Philip_Poulin"), wiki("Ice_hockey_at_the_2014_Winter_Olympics_–_Women's_tournament")],
    },
    timeline: {
      events: [
        ["The first World Chess Championship match is played", 1886],
        ["Bobby Fischer beats Boris Spassky in Reykjavík", 1972],
        ["Deep Blue defeats Garry Kasparov in a match", 1997],
        ["The first official World Snooker Championship is held", 1927],
      ],
      sources: [wiki("World_Chess_Championship_1886"), wiki("World_Chess_Championship_1972"), wiki("Deep_Blue_versus_Garry_Kasparov"), wiki("1927_World_Snooker_Championship")],
    },
    overtime: {
      prompt: "Which center fielder, nicknamed the 'Grey Eagle', holds MLB's career record for doubles?",
      answer: "Tris Speaker",
      wrong: ["Ty Cobb", "Stan Musial", "Pete Rose"],
      explanation: "Tris Speaker finished his career with 792 doubles, most of them for Cleveland.",
      sources: [wiki("Tris_Speaker")],
    },
  }),

  puzzle(137, {
    scout: {
      clue: "This Filipino fighter, who later served as a senator in his home country, won world championships in eight different weight divisions.",
      answer: "Manny Pacquiao",
      wrong: ["Oscar De La Hoya", "Juan Manuel Márquez", "Marco Antonio Barrera"],
      explanation: "Manny Pacquiao became the first boxer to win major world titles in eight weight divisions.",
      sources: [wiki("Manny_Pacquiao")],
    },
    teammates: {
      athletes: ["Isaac Bruce", "Torry Holt"],
      answer: "St. Louis Rams",
      wrong: ["San Francisco 49ers", "Jacksonville Jaguars", "Seattle Seahawks"],
      explanation: "Bruce and Holt were the receiving stars of the 'Greatest Show on Turf' St. Louis Rams. Bruce finished his career in San Francisco, and Holt ended his in Jacksonville.",
      sources: [wiki("St._Louis_Rams")],
    },
    replay: {
      clue: "At the 1998 Nagano Olympics, a French figure skater defies the rules by performing a backflip and landing on one blade.",
      answer: "Surya Bonaly",
      wrong: ["Katarina Witt", "Michelle Kwan", "Tara Lipinski"],
      explanation: "Surya Bonaly finished tenth in Nagano, but her backflip became one of the most remembered moments of the competition.",
      sources: [wiki("Surya_Bonaly")],
    },
    timeline: {
      events: [
        ["The Queensberry rules for boxing are published", 1867],
        ["The first World Athletics Championships are held", 1983],
        ["The World Anti-Doping Agency is founded", 1999],
        ["The first modern Commonwealth Games are held as the British Empire Games", 1930],
      ],
      sources: [wiki("Marquess_of_Queensberry_rules"), wiki("1983_World_Championships_in_Athletics"), wiki("World_Anti-Doping_Agency"), wiki("1930_British_Empire_Games")],
    },
    overtime: {
      prompt: "Which Austrian skier won the downhill, slalom and giant slalom at the 1956 Winter Olympics?",
      answer: "Toni Sailer",
      wrong: ["Jean-Claude Killy", "Franz Klammer", "Karl Schranz"],
      explanation: "Toni Sailer swept the three men's alpine events at Cortina d'Ampezzo.",
      sources: [wiki("Toni_Sailer")],
    },
  }),

  puzzle(138, {
    scout: {
      clue: "This Soviet gymnast captivated television viewers at the 1972 Munich Olympics with daring skills, including a backward somersault on the balance beam, and won three gold medals there.",
      answer: "Olga Korbut",
      wrong: ["Ludmilla Tourischeva", "Nelli Kim", "Vera Čáslavská"],
      explanation: "Olga Korbut won a fourth Olympic gold medal at the 1976 Montreal Games.",
      sources: [wiki("Olga_Korbut")],
    },
    teammates: {
      athletes: ["Mark Stone", "William Karlsson"],
      answer: "Vegas Golden Knights",
      wrong: ["Ottawa Senators", "Anaheim Ducks", "Columbus Blue Jackets"],
      explanation: "Stone and Karlsson won the 2023 Stanley Cup together with the Vegas Golden Knights. Stone came from Ottawa, while Karlsson had played for Anaheim and Columbus.",
      sources: [wiki("Vegas_Golden_Knights")],
    },
    replay: {
      clue: "With the 1993 NBA Finals tied in the closing seconds of Game 6, a Chicago guard receives a pass from Horace Grant and hits a three-pointer to seal the Bulls' third straight title.",
      answer: "John Paxson",
      wrong: ["Steve Kerr", "B. J. Armstrong", "Scottie Pippen"],
      explanation: "John Paxson's three gave the Bulls a 99–98 win over the Phoenix Suns.",
      sources: [wiki("1993_NBA_Finals"), wiki("John_Paxson")],
    },
    timeline: {
      events: [
        ["The NCAA bans dunking in college basketball", 1967],
        ["The first NBA three-point contest is held", 1986],
        ["The Soviet Union beats the United States in a disputed Olympic basketball final", 1972],
        ["The NBA introduces the slam dunk contest at All-Star weekend", 1984],
      ],
      sources: [wiki("Slam_dunk"), wiki("Three-Point_Contest"), wiki("United_States–Soviet_Union_men's_basketball_rivalry"), wiki("NBA_Slam_Dunk_Contest")],
    },
    overtime: {
      prompt: "Which Ukrainian pole vaulter broke 35 world records during his career?",
      answer: "Sergey Bubka",
      wrong: ["Renaud Lavillenie", "Armand Duplantis", "Yevgeny Lukyanenko"],
      explanation: "Sergey Bubka was the first pole vaulter to clear six meters, doing so indoors in 1985.",
      sources: [wiki("Sergey_Bubka")],
    },
  }),

  puzzle(139, {
    scout: {
      clue: "Born in Athens to Nigerian parents, this forward was the 15th pick in the 2013 draft and became a two-time NBA MVP before leading Milwaukee to a championship.",
      answer: "Giannis Antetokounmpo",
      wrong: ["Joel Embiid", "Pascal Siakam", "Kawhi Leonard"],
      explanation: "Giannis Antetokounmpo won MVP awards in 2019 and 2020 and was Finals MVP when the Bucks won the 2021 title.",
      sources: [wiki("Giannis_Antetokounmpo")],
    },
    teammates: {
      athletes: ["Ryan Zimmerman", "Stephen Strasburg"],
      answer: "Washington Nationals",
      wrong: ["Montreal Expos", "New York Mets", "Baltimore Orioles"],
      explanation: "Zimmerman and Strasburg spent their entire major league careers with the Washington Nationals and won the 2019 World Series together.",
      sources: [wiki("2019_Washington_Nationals_season")],
    },
    replay: {
      clue: "After South Africa wins the 1995 Rugby World Cup final, Nelson Mandela, wearing the captain's jersey, hands the trophy to that captain.",
      answer: "François Pienaar",
      wrong: ["Jonah Lomu", "Siya Kolisi", "Chester Williams"],
      explanation: "François Pienaar captained the Springboks to a 15–12 extra-time win over New Zealand.",
      sources: [wiki("1995_Rugby_World_Cup_final"), wiki("François_Pienaar")],
    },
    timeline: {
      events: [
        ["Northern English clubs break away to form what becomes rugby league", 1895],
        ["The first tied Test match is played in cricket", 1960],
        ["The first men's T20 World Cup is held", 2007],
        ["The first day-night Test match is played", 2015],
      ],
      sources: [wiki("History_of_rugby_league"), wiki("1960–61_West_Indian_cricket_team_in_Australia"), wiki("2007_ICC_World_Twenty20"), wiki("Day–night_cricket")],
    },
    overtime: {
      prompt: "Which city hosted the first Summer Olympics in South America?",
      answer: "Rio de Janeiro",
      wrong: ["Buenos Aires", "São Paulo", "Lima"],
      explanation: "Rio de Janeiro hosted the 2016 Summer Olympics.",
      sources: [wiki("2016_Summer_Olympics")],
    },
  }),

  puzzle(140, {
    scout: {
      clue: "A midfielder celebrated for his close control, he played 16 senior seasons for Barcelona and won two European Championships with Spain before moving to Japan.",
      answer: "Andrés Iniesta",
      wrong: ["Xavi", "Cesc Fàbregas", "Sergio Busquets"],
      explanation: "Andrés Iniesta left Barcelona for Vissel Kobe in 2018, having won Euro 2008 and Euro 2012 with Spain.",
      sources: [wiki("Andrés_Iniesta")],
    },
    teammates: {
      athletes: ["Lindsay Whalen", "Seimone Augustus"],
      answer: "Minnesota Lynx",
      wrong: ["Los Angeles Sparks", "Chicago Sky", "Connecticut Sun"],
      explanation: "Whalen and Augustus won four WNBA championships together with the Minnesota Lynx. Augustus played her final season with the Sparks.",
      sources: [wiki("Minnesota_Lynx")],
    },
    replay: {
      clue: "In the 10,000-meter final at the 1972 Munich Olympics, a Finnish runner falls after tangling with another competitor, gets up, and goes on to win in world-record time.",
      answer: "Lasse Virén",
      wrong: ["Frank Shorter", "Miruts Yifter", "Kipchoge Keino"],
      explanation: "Lasse Virén won both the 5,000 and 10,000 meters in Munich and repeated the double in 1976.",
      sources: [wiki("Lasse_Virén")],
    },
    timeline: {
      events: [
        ["The first Asian Games are held", 1951],
        ["Canada and the Soviet Union play the Summit Series", 1972],
        ["Women's ice hockey debuts at the Winter Olympics", 1998],
        ["The National Women's Soccer League begins play", 2013],
      ],
      sources: [wiki("1951_Asian_Games"), wiki("Summit_Series"), wiki("Ice_hockey_at_the_1998_Winter_Olympics"), wiki("2013_NWSL_season")],
    },
    overtime: {
      prompt: "Which country became the first African nation to win a men's World Cup match, beating Mexico in 1978?",
      answer: "Tunisia",
      wrong: ["Morocco", "Algeria", "Cameroon"],
      explanation: "Tunisia beat Mexico 3–1 at the 1978 World Cup in Argentina.",
      sources: [wiki("1978_FIFA_World_Cup_Group_2")],
    },
  }),
];
