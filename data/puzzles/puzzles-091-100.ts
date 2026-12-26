import { puzzle, wiki } from "./builders";

export const PUZZLES_091_100 = [
  puzzle(91, {
    scout: {
      clue: "A clay-court specialist from Warsaw, she became the first Polish player to win a Grand Slam singles title at the 2020 French Open and won 37 straight matches in early 2022.",
      answer: "Iga Świątek",
      wrong: ["Agnieszka Radwańska", "Aryna Sabalenka", "Simona Halep"],
      explanation: "Iga Świątek won the French Open again in 2022, 2023 and 2024, and added Wimbledon in 2025.",
      sources: [wiki("Iga_Świątek")],
    },
    teammates: {
      athletes: ["Calvin Johnson", "Matthew Stafford"],
      answer: "Detroit Lions",
      wrong: ["Chicago Bears", "Green Bay Packers", "Minnesota Vikings"],
      explanation: "Stafford and Johnson played together for the Detroit Lions from 2009 to 2015, including Johnson's 1,964-yard season in 2012.",
      sources: [wiki("Calvin_Johnson"), wiki("Matthew_Stafford")],
    },
    replay: {
      clue: "To open Super Bowl XLI in 2007, a Bears rookie takes the opening kickoff 92 yards for a touchdown against Indianapolis.",
      answer: "Devin Hester",
      wrong: ["Brian Urlacher", "Gale Sayers", "Robbie Gould"],
      explanation: "Devin Hester's return was the first kickoff returned for a touchdown to start a Super Bowl.",
      sources: [wiki("Devin_Hester"), wiki("Super_Bowl_XLI")],
    },
    timeline: {
      events: [
        ["The Baltimore Colts move overnight to Indianapolis", 1984],
        ["The Cleveland Browns' owner announces a move to Baltimore", 1995],
        ["The New England Patriots are fined in the Spygate scandal", 2007],
        ["The NFL regular season expands to 17 games", 2021],
      ],
      sources: [wiki("Indianapolis_Colts"), wiki("Cleveland_Browns_relocation_controversy"), wiki("Spygate_(NFL)"), wiki("2021_NFL_season")],
    },
    overtime: {
      prompt: "Which country won the 2011 Women's World Cup, beating the United States on penalties in the final?",
      answer: "Japan",
      wrong: ["Germany", "Sweden", "England"],
      explanation: "Japan became the first Asian team to win a senior FIFA World Cup, with Homare Sawa named the tournament's best player.",
      sources: [wiki("2011_FIFA_Women's_World_Cup")],
    },
  }),

  puzzle(92, {
    scout: {
      clue: "Selected 41st overall in 2014 during a televised draft break, this Serbian center became a three-time MVP known for his passing and led Denver to its first NBA title.",
      answer: "Nikola Jokić",
      wrong: ["Joel Embiid", "Domantas Sabonis", "Karl-Anthony Towns"],
      explanation: "Nikola Jokić was named Finals MVP in 2023 after the Nuggets beat the Miami Heat.",
      sources: [wiki("Nikola_Jokić")],
    },
    teammates: {
      athletes: ["Mike Bossy", "Denis Potvin"],
      answer: "New York Islanders",
      wrong: ["New York Rangers", "Philadelphia Flyers", "Buffalo Sabres"],
      explanation: "Bossy and Potvin won four consecutive Stanley Cups with the New York Islanders from 1980 to 1983.",
      sources: [wiki("New_York_Islanders"), wiki("Mike_Bossy"), wiki("Denis_Potvin")],
    },
    replay: {
      clue: "In the 15th and final round of the 1971 'Fight of the Century' at Madison Square Garden, an undefeated heavyweight champion lands a left hook that knocks Muhammad Ali to the canvas.",
      answer: "Joe Frazier",
      wrong: ["George Foreman", "Ken Norton", "Floyd Patterson"],
      explanation: "Joe Frazier won a unanimous decision, handing Ali the first professional defeat of his career.",
      sources: [wiki("Fight_of_the_Century"), wiki("Joe_Frazier")],
    },
    timeline: {
      events: [
        ["Willie O'Ree becomes the first Black player in the NHL", 1958],
        ["Jacques Plante begins regularly wearing a goaltender's mask", 1959],
        ["The NHL retires Wayne Gretzky's number 99 league-wide", 2000],
        ["The Winnipeg Jets become the Phoenix Coyotes", 1996],
      ],
      sources: [wiki("Willie_O'Ree"), wiki("Jacques_Plante"), wiki("Wayne_Gretzky"), wiki("Phoenix_Coyotes")],
    },
    overtime: {
      prompt: "Which country, known for its 'Mighty Magyars' team, lost the 1954 World Cup final to West Germany?",
      answer: "Hungary",
      wrong: ["Austria", "Uruguay", "Brazil"],
      explanation: "Hungary took a 2–0 lead in Bern but lost 3–2, ending a long unbeaten run.",
      sources: [wiki("1954_FIFA_World_Cup_final")],
    },
  }),

  puzzle(93, {
    scout: {
      clue: "A Pittsburgh native with a famously quick release, he became the first NFL quarterback to throw for 5,000 yards in a season, in 1984, and spent 17 seasons in Miami.",
      answer: "Dan Marino",
      wrong: ["John Elway", "Jim Kelly", "Warren Moon"],
      explanation: "Dan Marino threw 48 touchdown passes in his MVP season of 1984 but never won a Super Bowl.",
      sources: [wiki("Dan_Marino")],
    },
    teammates: {
      athletes: ["Rod Brind'Amour", "Cam Ward"],
      answer: "Carolina Hurricanes",
      wrong: ["Tampa Bay Lightning", "Washington Capitals", "Florida Panthers"],
      explanation: "Captain Brind'Amour and rookie goaltender Ward won the 2006 Stanley Cup with the Carolina Hurricanes. Ward was named Conn Smythe Trophy winner.",
      sources: [wiki("2006_Stanley_Cup_Finals"), wiki("Rod_Brind'Amour"), wiki("Cam_Ward_(ice_hockey)")],
    },
    replay: {
      clue: "In January 1973, the Barbarians move the ball through a long chain of passes from their own goal line, and a Welsh scrum-half dives over in the corner against New Zealand.",
      answer: "Gareth Edwards",
      wrong: ["J. P. R. Williams", "Barry John", "Phil Bennett"],
      explanation: "Gareth Edwards scored what became known simply as 'That Try' at Cardiff Arms Park.",
      sources: [wiki("Gareth_Edwards_(rugby_union)"), wiki("Barbarian_F.C.")],
    },
    timeline: {
      events: [
        ["France joins the Five Nations rugby championship", 1910],
        ["The Springboks tour New Zealand amid widespread protests", 1981],
        ["Rugby union officially becomes professional", 1995],
        ["Wales wins the Six Nations Grand Slam under Warren Gatland", 2008],
      ],
      sources: [wiki("1910_Five_Nations_Championship"), wiki("1981_South_Africa_rugby_union_tour_of_New_Zealand"), wiki("History_of_rugby_union"), wiki("2008_Six_Nations_Championship")],
    },
    overtime: {
      prompt: "Which club became the first from the Netherlands to win the European Cup, in 1970?",
      answer: "Feyenoord",
      wrong: ["Ajax", "PSV Eindhoven", "AZ Alkmaar"],
      explanation: "Feyenoord beat Celtic 2–1 after extra time in Milan, with Ove Kindvall scoring the winner.",
      sources: [wiki("1970_European_Cup_final"), wiki("Feyenoord")],
    },
  }),

  puzzle(94, {
    scout: {
      clue: "A German striker who helped her country win World Cup titles in 2003 and 2007, she was named FIFA Women's World Player of the Year three years in a row.",
      answer: "Birgit Prinz",
      wrong: ["Nadine Angerer", "Kerstin Garefrekes", "Alexandra Popp"],
      explanation: "Birgit Prinz won the world player award from 2003 to 2005 and scored 14 goals at Women's World Cups.",
      sources: [wiki("Birgit_Prinz")],
    },
    teammates: {
      athletes: ["Henrik Sedin", "Daniel Sedin"],
      answer: "Vancouver Canucks",
      wrong: ["Edmonton Oilers", "Calgary Flames", "Ottawa Senators"],
      explanation: "The Sedin twins spent their entire NHL careers with the Vancouver Canucks and led the team to the 2011 Stanley Cup Final.",
      sources: [wiki("Henrik_Sedin"), wiki("Daniel_Sedin"), wiki("Vancouver_Canucks")],
    },
    replay: {
      clue: "After England wins the 2005 Edgbaston Test by two runs, an England all-rounder crouches down to console Australia's Brett Lee, who had just been dismissed.",
      answer: "Andrew Flintoff",
      wrong: ["Michael Vaughan", "Kevin Pietersen", "Steve Harmison"],
      explanation: "Andrew Flintoff's gesture of sportsmanship became one of the defining images of the 2005 Ashes.",
      sources: [wiki("Andrew_Flintoff"), wiki("2005_Ashes_series")],
    },
    timeline: {
      events: [
        ["Don Bradman scores a duck in his final Test innings", 1948],
        ["Australia bowls underarm to prevent New Zealand from tying a match", 1981],
        ["South Africa returns to international cricket after apartheid", 1991],
        ["England wins the Cricket World Cup on a boundary countback", 2019],
      ],
      sources: [wiki("Don_Bradman"), wiki("Underarm_bowling_incident_of_1981"), wiki("South_African_cricket_team_in_India_in_1991–92"), wiki("2019_Cricket_World_Cup_final")],
    },
    overtime: {
      prompt: "Which Austrian city hosted the Winter Olympics in both 1964 and 1976?",
      answer: "Innsbruck",
      wrong: ["Grenoble", "Cortina d'Ampezzo", "Garmisch-Partenkirchen"],
      explanation: "Innsbruck stepped in for the 1976 Games after Denver withdrew, twelve years after its first Winter Olympics.",
      sources: [wiki("1964_Winter_Olympics"), wiki("1976_Winter_Olympics")],
    },
  }),

  puzzle(95, {
    scout: {
      clue: "The heavyweight boxing champion at the 1968 Olympics, he later became a minister and then, at 45, regained a heavyweight title by knocking out Michael Moorer.",
      answer: "George Foreman",
      wrong: ["Larry Holmes", "Joe Frazier", "Ken Norton"],
      explanation: "George Foreman became the oldest heavyweight champion in 1994, twenty years after losing the title to Muhammad Ali.",
      sources: [wiki("George_Foreman")],
    },
    teammates: {
      athletes: ["Vincent Kompany", "David Silva"],
      answer: "Manchester City",
      wrong: ["Liverpool", "Arsenal", "Chelsea"],
      explanation: "Kompany captained Manchester City through the years in which Silva orchestrated its midfield, winning four league titles together between 2012 and 2019.",
      sources: [wiki("Vincent_Kompany"), wiki("David_Silva")],
    },
    replay: {
      clue: "At the 1976 Montreal Olympics, a Japanese gymnast performs on the rings despite breaking his leg on the floor exercise, helping his team edge the Soviet Union for gold.",
      answer: "Shun Fujimoto",
      wrong: ["Sawao Kato", "Nikolai Andrianov", "Mitsuo Tsukahara"],
      explanation: "Shun Fujimoto scored 9.7 on the rings and landed on one leg; Japan won the team title by a fraction of a point.",
      sources: [wiki("Shun_Fujimoto")],
    },
    timeline: {
      events: [
        ["Olga Korbut and the Soviet women win team gold in Munich", 1972],
        ["The United States men's gymnastics team wins team gold in Los Angeles", 1984],
        ["Andreea Răducan is stripped of an Olympic gold medal", 2000],
        ["China wins the men's team gymnastics title in Beijing", 2008],
      ],
      sources: [wiki("Gymnastics_at_the_1972_Summer_Olympics"), wiki("Gymnastics_at_the_1984_Summer_Olympics"), wiki("Andreea_Răducan"), wiki("Gymnastics_at_the_2008_Summer_Olympics_–_Men's_artistic_team_all-around")],
    },
    overtime: {
      prompt: "Which Minneapolis Lakers center dominated the early NBA and led the league to widen the free-throw lane in 1951?",
      answer: "George Mikan",
      wrong: ["Bob Pettit", "Bill Sharman", "Dolph Schayes"],
      explanation: "George Mikan won five championships with Minneapolis. The widening of the lane was known as the 'Mikan rule'.",
      sources: [wiki("George_Mikan")],
    },
  }),

  puzzle(96, {
    scout: {
      clue: "A Slovenian cyclist who won the Tour de France on his debut in 2020, he won the Giro d'Italia, the Tour de France and the world road race title in 2024.",
      answer: "Tadej Pogačar",
      wrong: ["Primož Roglič", "Jonas Vingegaard", "Remco Evenepoel"],
      explanation: "Tadej Pogačar's 2024 season made him only the third man to complete cycling's Triple Crown.",
      sources: [wiki("Tadej_Pogačar")],
    },
    teammates: {
      athletes: ["Leighton Baines", "Tim Howard"],
      answer: "Everton",
      wrong: ["Liverpool", "Newcastle United", "Tottenham Hotspur"],
      explanation: "Baines and Howard spent eight seasons together at Everton, from 2007 to 2015, with Howard in goal and Baines taking free kicks from left back.",
      sources: [wiki("Everton_F.C."), wiki("Leighton_Baines"), wiki("Tim_Howard")],
    },
    replay: {
      clue: "In a snowstorm on the Passo di Gavia during the 1988 Giro d'Italia, an American rider in the pink jersey struggles through the freezing descent and goes on to win the race.",
      answer: "Andy Hampsten",
      wrong: ["Erik Breukink", "Urs Freuler", "Franco Chioccioli"],
      explanation: "Andy Hampsten became the first American to win the Giro d'Italia.",
      sources: [wiki("Andy_Hampsten"), wiki("1988_Giro_d'Italia")],
    },
    timeline: {
      events: [
        ["Fausto Coppi and Gino Bartali share a water bottle on a mountain stage", 1952],
        ["Tom Simpson dies on Mont Ventoux during the Tour de France", 1967],
        ["Marco Pantani is expelled from the Giro d'Italia", 1999],
        ["Charly Gaul wins the Tour de France", 1958],
      ],
      sources: [wiki("1952_Tour_de_France"), wiki("Tom_Simpson"), wiki("Marco_Pantani"), wiki("1958_Tour_de_France")],
    },
    overtime: {
      prompt: "Who became the first Japanese man to win a major golf championship, at the 2021 Masters?",
      answer: "Hideki Matsuyama",
      wrong: ["Isao Aoki", "Shigeki Maruyama", "Toru Taniguchi"],
      explanation: "Hideki Matsuyama won the 2021 Masters by one stroke over Will Zalatoris.",
      sources: [wiki("Hideki_Matsuyama"), wiki("2021_Masters_Tournament")],
    },
  }),

  puzzle(97, {
    scout: {
      clue: "After starting at a junior college and transferring to California, this quarterback slipped to 24th in the 2005 draft, spent three seasons backing up Brett Favre, and won four NFL MVP awards.",
      answer: "Aaron Rodgers",
      wrong: ["Joe Montana", "Matt Ryan", "Russell Wilson"],
      explanation: "Aaron Rodgers was MVP of Super Bowl XLV and won league MVP awards in 2011, 2014, 2020 and 2021.",
      sources: [wiki("Aaron_Rodgers")],
    },
    teammates: {
      athletes: ["Marco Reus", "Mats Hummels"],
      answer: "Borussia Dortmund",
      wrong: ["Schalke 04", "Bayer Leverkusen", "VfB Stuttgart"],
      explanation: "Reus and Hummels played together for Borussia Dortmund in the team that reached the 2013 Champions League final.",
      sources: [wiki("Borussia_Dortmund"), wiki("Marco_Reus"), wiki("Mats_Hummels")],
    },
    replay: {
      clue: "In a friendly in Stockholm in November 2012, a Swedish striker scores four goals against England, the last a 30-yard overhead kick.",
      answer: "Zlatan Ibrahimović",
      wrong: ["Henrik Larsson", "Freddie Ljungberg", "Marcus Berg"],
      explanation: "Zlatan Ibrahimović's overhead kick beat Joe Hart and won the FIFA Puskás Award for 2013.",
      sources: [wiki("Zlatan_Ibrahimović")],
    },
    timeline: {
      events: [
        ["Pelé's Brazil beats Italy in the World Cup final in Mexico City", 1970],
        ["Manchester United players die in the Munich air disaster", 1958],
        ["England introduces three points for a league win", 1981],
        ["The first Ballon d'Or Féminin is awarded", 2018],
      ],
      sources: [wiki("1970_FIFA_World_Cup_final"), wiki("Munich_air_disaster"), wiki("Three_points_for_a_win"), wiki("2018_Ballon_d'Or")],
    },
    overtime: {
      prompt: "Which Australian swimmer won the 100-meter freestyle at three consecutive Olympics, in 1956, 1960 and 1964?",
      answer: "Dawn Fraser",
      wrong: ["Shane Gould", "Murray Rose", "Libby Trickett"],
      explanation: "Dawn Fraser was the first swimmer to win the same individual event at three straight Olympics.",
      sources: [wiki("Dawn_Fraser")],
    },
  }),

  puzzle(98, {
    scout: {
      clue: "Dressed all in black, this Soviet goalkeeper spent his entire senior career at Dynamo Moscow and remains the only goalkeeper to win the men's Ballon d'Or.",
      answer: "Lev Yashin",
      wrong: ["Gordon Banks", "Dino Zoff", "Peter Shilton"],
      explanation: "Lev Yashin, the 'Black Spider', won the Ballon d'Or in 1963.",
      sources: [wiki("Lev_Yashin")],
    },
    teammates: {
      athletes: ["Fernando Torres", "Koke"],
      answer: "Atlético Madrid",
      wrong: ["Real Madrid", "Barcelona", "Valencia"],
      explanation: "Torres returned to Atlético Madrid in 2015 and played alongside Koke, a lifelong player at the club, until 2018.",
      sources: [wiki("Atlético_Madrid"), wiki("Fernando_Torres"), wiki("Koke_(footballer,_born_1992)")],
    },
    replay: {
      clue: "During the 1980 NBA Finals, a Philadelphia forward drives along the baseline, appears to have gone too far, and reaches behind the backboard to scoop in a layup.",
      answer: "Julius Erving",
      wrong: ["Moses Malone", "George Gervin", "Darryl Dawkins"],
      explanation: "Julius Erving's 'Baseline Move' against the Lakers became one of the signature plays of his career.",
      sources: [wiki("Julius_Erving"), wiki("1980_NBA_Finals")],
    },
    timeline: {
      events: [
        ["The Minneapolis Lakers move to Los Angeles", 1960],
        ["The Seattle SuperSonics move to Oklahoma City", 2008],
        ["The NBA suspends its season after Rudy Gobert tests positive for COVID-19", 2020],
        ["The Charlotte Hornets and Miami Heat begin play", 1988],
      ],
      sources: [wiki("Los_Angeles_Lakers"), wiki("Oklahoma_City_Thunder"), wiki("2019–20_NBA_season"), wiki("1988–89_NBA_season")],
    },
    overtime: {
      prompt: "Which team won the 1999 Stanley Cup, its first since moving from Minnesota?",
      answer: "Dallas Stars",
      wrong: ["Buffalo Sabres", "Colorado Avalanche", "Detroit Red Wings"],
      explanation: "The Dallas Stars, formerly the Minnesota North Stars, beat Buffalo in triple overtime of Game 6.",
      sources: [wiki("1999_Stanley_Cup_Finals")],
    },
  }),

  puzzle(99, {
    scout: {
      clue: "A California-born driver who grew up racing open-wheel cars, he drove the rainbow-colored No. 24 Chevrolet to four NASCAR Cup championships.",
      answer: "Jeff Gordon",
      wrong: ["Jimmie Johnson", "Dale Earnhardt Jr.", "Kevin Harvick"],
      explanation: "Jeff Gordon won Cup titles in 1995, 1997, 1998 and 2001 with Hendrick Motorsports.",
      sources: [wiki("Jeff_Gordon")],
    },
    teammates: {
      athletes: ["Bobby Moore", "Geoff Hurst"],
      answer: "West Ham United",
      wrong: ["Arsenal", "Tottenham Hotspur", "Chelsea"],
      explanation: "Moore and Hurst won the FA Cup and the Cup Winners' Cup with West Ham United before starring for England in the 1966 World Cup final.",
      sources: [wiki("West_Ham_United_F.C."), wiki("Bobby_Moore"), wiki("Geoff_Hurst")],
    },
    replay: {
      clue: "At the 1968 Mexico City Olympics, an American sprinter wins the 100 meters in 9.95 seconds, the first officially recognized time under 10 seconds.",
      answer: "Jim Hines",
      wrong: ["Charlie Greene", "Ronnie Ray Smith", "Armin Hary"],
      explanation: "Jim Hines also anchored the United States to gold in the 4×100-meter relay in Mexico City.",
      sources: [wiki("Jim_Hines")],
    },
    timeline: {
      events: [
        ["Man o' War loses his only race, to Upset", 1919],
        ["Phar Lap wins the Melbourne Cup", 1930],
        ["Ruffian breaks down during a match race against Foolish Pleasure", 1975],
        ["Barbaro is injured at the Preakness Stakes", 2006],
      ],
      sources: [wiki("Man_o'_War"), wiki("Phar_Lap"), wiki("Ruffian_(horse)"), wiki("Barbaro_(horse)")],
    },
    overtime: {
      prompt: "Which Italian club won its only Serie A title in 1984–85, coached by Osvaldo Bagnoli?",
      answer: "Hellas Verona",
      wrong: ["Fiorentina", "Sampdoria", "Parma"],
      explanation: "Hellas Verona finished four points ahead of Torino to win the 1984–85 Scudetto.",
      sources: [wiki("1984–85_Serie_A"), wiki("Hellas_Verona_FC")],
    },
  }),

  puzzle(100, {
    scout: {
      clue: "A former apprentice plumber from Dublin, he became the first fighter to hold UFC titles in two weight classes at the same time.",
      answer: "Conor McGregor",
      wrong: ["Khabib Nurmagomedov", "José Aldo", "Nate Diaz"],
      explanation: "Conor McGregor won the featherweight title in 2015 and added the lightweight title by beating Eddie Alvarez in 2016.",
      sources: [wiki("Conor_McGregor")],
    },
    teammates: {
      athletes: ["Sue Bird", "Lauren Jackson"],
      answer: "Seattle Storm",
      wrong: ["Los Angeles Sparks", "Houston Comets", "Sacramento Monarchs"],
      explanation: "Bird and Jackson won WNBA championships together with the Seattle Storm in 2004 and 2010.",
      sources: [wiki("Seattle_Storm"), wiki("Sue_Bird"), wiki("Lauren_Jackson")],
    },
    replay: {
      clue: "Returning to Camp Nou in November 2002 after his controversial transfer from Barcelona to Real Madrid, a Portuguese winger goes to take a corner and a pig's head is thrown onto the pitch.",
      answer: "Luis Figo",
      wrong: ["Rui Costa", "Deco", "Pauleta"],
      explanation: "Luis Figo's 2000 move to Real Madrid made him a hated figure among Barcelona supporters.",
      sources: [wiki("Luis_Figo")],
    },
    timeline: {
      events: [
        ["Jack Johnson loses the heavyweight title to Jess Willard in Havana", 1915],
        ["Rocky Graziano and Tony Zale fight their first middleweight bout", 1946],
        ["Christy Martin fights on the undercard of Tyson–Bruno", 1996],
        ["Oleksandr Usyk unifies the heavyweight titles by beating Tyson Fury", 2024],
      ],
      sources: [wiki("Jess_Willard"), wiki("Tony_Zale"), wiki("Christy_Martin"), wiki("Tyson_Fury_vs._Oleksandr_Usyk")],
    },
    overtime: {
      prompt: "Which country hosted the 1990 FIFA World Cup, won by West Germany?",
      answer: "Italy",
      wrong: ["Spain", "Mexico", "Argentina"],
      explanation: "Italy hosted the 1990 World Cup, and West Germany beat Argentina 1–0 in the final in Rome.",
      sources: [wiki("1990_FIFA_World_Cup")],
    },
  }),
];
