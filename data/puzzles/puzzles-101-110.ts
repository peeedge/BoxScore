import { puzzle, wiki } from "./builders";

export const PUZZLES_101_110 = [
  puzzle(101, {
    scout: {
      clue: "A stocky catcher who grew up in St. Louis, he won 10 World Series championships as a Yankees player and became equally famous for his tangled sayings.",
      answer: "Yogi Berra",
      wrong: ["Roy Campanella", "Bill Dickey", "Johnny Bench"],
      explanation: "Yogi Berra won three American League MVP awards and later managed both the Yankees and the Mets.",
      sources: [wiki("Yogi_Berra")],
    },
    teammates: {
      athletes: ["Alan Trammell", "Lou Whitaker"],
      answer: "Detroit Tigers",
      wrong: ["Cleveland Indians", "Chicago White Sox", "Minnesota Twins"],
      explanation: "Trammell and Whitaker formed the Detroit Tigers' double-play combination for 19 seasons and won the 1984 World Series together.",
      sources: [wiki("Alan_Trammell"), wiki("Lou_Whitaker")],
    },
    replay: {
      clue: "With his back to home plate in center field at the Polo Grounds, a Giants outfielder catches Vic Wertz's long drive over his shoulder in Game 1 of the 1954 World Series.",
      answer: "Willie Mays",
      wrong: ["Mickey Mantle", "Duke Snider", "Al Kaline"],
      explanation: "Willie Mays made 'The Catch', and the Giants went on to sweep Cleveland.",
      sources: [wiki("The_Catch_(baseball)"), wiki("1954_World_Series")],
    },
    timeline: {
      events: [
        ["The National Association, baseball's first professional league, begins play", 1871],
        ["Helen Wills Moody wins the first of her eight Wimbledon singles titles", 1927],
        ["The Minneapolis Lakers win their first BAA championship", 1949],
        ["The Minnesota Vikings play their first season", 1961],
      ],
      sources: [wiki("National_Association_of_Professional_Base_Ball_Players"), wiki("Helen_Wills_Moody"), wiki("1949_BAA_Finals"), wiki("1961_Minnesota_Vikings_season")],
    },
    overtime: {
      prompt: "Which country became the first to host the men's FIFA World Cup twice, in 1970 and 1986?",
      answer: "Mexico",
      wrong: ["Italy", "Brazil", "Argentina"],
      explanation: "Mexico hosted the World Cup in 1970, when Brazil won, and in 1986, when Argentina won.",
      sources: [wiki("1970_FIFA_World_Cup"), wiki("1986_FIFA_World_Cup")],
    },
  }),

  puzzle(102, {
    scout: {
      clue: "A slender guard from Davidson College, he became the first unanimous NBA MVP in 2016, the same season his team won 73 games.",
      answer: "Stephen Curry",
      wrong: ["Klay Thompson", "Damian Lillard", "James Harden"],
      explanation: "Stephen Curry made 402 three-pointers in the 2015–16 regular season for the Golden State Warriors.",
      sources: [wiki("Stephen_Curry"), wiki("2015–16_Golden_State_Warriors_season")],
    },
    teammates: {
      athletes: ["Pekka Rinne", "Roman Josi"],
      answer: "Nashville Predators",
      wrong: ["Chicago Blackhawks", "St. Louis Blues", "Columbus Blue Jackets"],
      explanation: "Rinne and Josi led the Nashville Predators to their first Stanley Cup Final in 2017.",
      sources: [wiki("2017_Stanley_Cup_Final"), wiki("Roman_Josi")],
    },
    replay: {
      clue: "With 0.9 seconds left in Game 6 of the 2014 Western Conference first round, a Portland guard hits a three-pointer over Houston's Chandler Parsons to win the series.",
      answer: "Damian Lillard",
      wrong: ["LaMarcus Aldridge", "Wesley Matthews", "James Harden"],
      explanation: "Damian Lillard's buzzer-beater gave Portland a 4–2 series victory.",
      sources: [wiki("Damian_Lillard"), wiki("2014_NBA_playoffs")],
    },
    timeline: {
      events: [
        ["The first Henley Regatta is held", 1839],
        ["The original Wembley Stadium hosts the FA Cup final", 1923],
        ["The Brooklyn Dodgers win their only World Series in Brooklyn", 1955],
        ["The Tampa Bay Lightning and Ottawa Senators begin NHL play", 1992],
      ],
      sources: [wiki("Henley_Royal_Regatta"), wiki("1923_FA_Cup_final"), wiki("1955_World_Series"), wiki("1992–93_NHL_season")],
    },
    overtime: {
      prompt: "Which franchise won four consecutive Stanley Cups from 1980 to 1983?",
      answer: "New York Islanders",
      wrong: ["Edmonton Oilers", "Montreal Canadiens", "Philadelphia Flyers"],
      explanation: "The New York Islanders beat Philadelphia, Minnesota, Vancouver and Edmonton in those four finals.",
      sources: [wiki("New_York_Islanders")],
    },
  }),

  puzzle(103, {
    scout: {
      clue: "A serve-and-volley player from California, he won 14 Grand Slam singles titles, finishing his career by beating Andre Agassi in the 2002 US Open final.",
      answer: "Pete Sampras",
      wrong: ["Jim Courier", "Stefan Edberg", "Boris Becker"],
      explanation: "Pete Sampras won seven Wimbledon singles titles and five US Open singles titles.",
      sources: [wiki("Pete_Sampras")],
    },
    teammates: {
      athletes: ["Matt Ryan", "Julio Jones"],
      answer: "Atlanta Falcons",
      wrong: ["Carolina Panthers", "New Orleans Saints", "Dallas Cowboys"],
      explanation: "Ryan and Jones took the Atlanta Falcons to Super Bowl LI after the 2016 season.",
      sources: [wiki("Matt_Ryan_(American_football)"), wiki("Julio_Jones")],
    },
    replay: {
      clue: "At the 1988 European Championship final in Munich, a Dutch forward meets a looping cross from the left and volleys the ball in from a seemingly impossible angle against the Soviet Union.",
      answer: "Marco van Basten",
      wrong: ["Ruud Gullit", "Dennis Bergkamp", "Frank Rijkaard"],
      explanation: "Marco van Basten's volley sealed a 2–0 win and the Netherlands' first major international title.",
      sources: [wiki("UEFA_Euro_1988_final"), wiki("Marco_van_Basten")],
    },
    timeline: {
      events: [
        ["The first Scottish Cup final is played", 1874],
        ["Notre Dame stuns Army with its passing attack", 1913],
        ["Uruguay beats Brazil in the Maracanazo", 1950],
        ["The Chicago Sky win their first WNBA championship", 2021],
      ],
      sources: [wiki("1874_Scottish_Cup_final"), wiki("1913_Notre_Dame_vs._Army_football_game"), wiki("1950_FIFA_World_Cup_final"), wiki("2021_WNBA_Finals")],
    },
    overtime: {
      prompt: "Who was the first NFL player to rush for 2,000 yards in a season, doing so in only 14 games in 1973?",
      answer: "O. J. Simpson",
      wrong: ["Franco Harris", "Walter Payton", "Jim Brown"],
      explanation: "O. J. Simpson ran for 2,003 yards for the Buffalo Bills in 1973.",
      sources: [wiki("O._J._Simpson")],
    },
  }),

  puzzle(104, {
    scout: {
      clue: "A Texan who started out as a caddie, this golfer became renowned for his precise iron play and wrote the instructional book 'Five Lessons: The Modern Fundamentals of Golf'.",
      answer: "Ben Hogan",
      wrong: ["Byron Nelson", "Walter Hagen", "Gene Sarazen"],
      explanation: "Ben Hogan won nine major championships, including four U.S. Opens.",
      sources: [wiki("Ben_Hogan")],
    },
    teammates: {
      athletes: ["Dave Stieb", "George Bell"],
      answer: "Toronto Blue Jays",
      wrong: ["Montreal Expos", "Kansas City Royals", "Milwaukee Brewers"],
      explanation: "Stieb and Bell played together for the Toronto Blue Jays throughout the 1980s. Bell won the American League MVP award in 1987.",
      sources: [wiki("Dave_Stieb"), wiki("George_Bell_(outfielder)")],
    },
    replay: {
      clue: "At the 1998 Nagano Olympics, a 15-year-old American lands seven triple jumps in her free skate to win the figure skating gold medal.",
      answer: "Tara Lipinski",
      wrong: ["Michelle Kwan", "Nicole Bobek", "Maria Butyrskaya"],
      explanation: "Tara Lipinski became the youngest individual Winter Olympic gold medalist at that time.",
      sources: [wiki("Tara_Lipinski")],
    },
    timeline: {
      events: [
        ["England and Scotland play the first Calcutta Cup match", 1879],
        ["The St. Louis Cardinals' 'Gashouse Gang' wins the World Series", 1934],
        ["Don Bradman's 'Invincibles' tour England unbeaten", 1948],
        ["South Africa wins its first Rugby World Cup", 1995],
      ],
      sources: [wiki("Calcutta_Cup"), wiki("1934_World_Series"), wiki("1948_Australian_cricket_team_in_England"), wiki("1995_Rugby_World_Cup_final")],
    },
    overtime: {
      prompt: "Which city hosted the first Summer Olympics held in the Southern Hemisphere, in 1956?",
      answer: "Melbourne",
      wrong: ["Sydney", "Brisbane", "Cape Town"],
      explanation: "Melbourne hosted the 1956 Summer Olympics, although the equestrian events were held in Stockholm.",
      sources: [wiki("1956_Summer_Olympics")],
    },
  }),

  puzzle(105, {
    scout: {
      clue: "A diminutive Argentine playmaker, he moved to Napoli for a world-record fee in 1984 and led the club to its first two Italian league titles.",
      answer: "Diego Maradona",
      wrong: ["Michel Platini", "Roberto Baggio", "Zico"],
      explanation: "Diego Maradona won Serie A with Napoli in 1987 and 1990, as well as the 1989 UEFA Cup.",
      sources: [wiki("Diego_Maradona")],
    },
    teammates: {
      athletes: ["Jim Kelly", "Thurman Thomas"],
      answer: "Buffalo Bills",
      wrong: ["New England Patriots", "Pittsburgh Steelers", "Cleveland Browns"],
      explanation: "Kelly and Thomas led the Buffalo Bills to four consecutive Super Bowls after the 1990–1993 seasons.",
      sources: [wiki("Jim_Kelly"), wiki("Thurman_Thomas")],
    },
    replay: {
      clue: "At the 1993 Wimbledon final, a Czech player loses a commanding lead to Steffi Graf and breaks down in tears; the Duchess of Kent comforts her during the awards ceremony.",
      answer: "Jana Novotná",
      wrong: ["Conchita Martínez", "Helena Suková", "Gabriela Sabatini"],
      explanation: "Jana Novotná returned to Wimbledon to win the singles title in 1998.",
      sources: [wiki("1993_Wimbledon_Championships_–_Women's_singles_final"), wiki("Jana_Novotná")],
    },
    timeline: {
      events: [
        ["The Gaelic Athletic Association is founded in Ireland", 1884],
        ["Red Grange scores four touchdowns in the first 12 minutes against Michigan", 1924],
        ["The Cleveland Browns win the last AAFC championship", 1949],
        ["Germany wins its second consecutive Women's World Cup", 2007],
      ],
      sources: [wiki("Gaelic_Athletic_Association"), wiki("Red_Grange"), wiki("1949_AAFC_Championship_Game"), wiki("2007_FIFA_Women's_World_Cup")],
    },
    overtime: {
      prompt: "Which player became the first in NBA history to average a triple-double over a full season, in 1961–62?",
      answer: "Oscar Robertson",
      wrong: ["Wilt Chamberlain", "Jerry West", "Elgin Baylor"],
      explanation: "Oscar Robertson averaged 30.8 points, 12.5 rebounds and 11.4 assists for the Cincinnati Royals that season.",
      sources: [wiki("Oscar_Robertson")],
    },
  }),

  puzzle(106, {
    scout: {
      clue: "A 6-foot-4 forward who won two NCAA championships at Tennessee, she spent most of her WNBA career with the Los Angeles Sparks and won two league MVP awards.",
      answer: "Candace Parker",
      wrong: ["Seimone Augustus", "Tamika Catchings", "Sylvia Fowles"],
      explanation: "Candace Parker won WNBA championships with the Los Angeles Sparks and the Chicago Sky.",
      sources: [wiki("Candace_Parker")],
    },
    teammates: {
      athletes: ["Bobby Clarke", "Bernie Parent"],
      answer: "Philadelphia Flyers",
      wrong: ["Pittsburgh Penguins", "New York Rangers", "Montreal Canadiens"],
      explanation: "Clarke captained the Philadelphia Flyers, with Parent in goal, to Stanley Cups in 1974 and 1975.",
      sources: [wiki("Bobby_Clarke"), wiki("Bernie_Parent")],
    },
    replay: {
      clue: "During a July 2002 game against the Miami Sol, a Los Angeles center catches a pass from teammate DeLisha Milton-Jones and throws down the first dunk in a WNBA game.",
      answer: "Lisa Leslie",
      wrong: ["Sheryl Swoopes", "Tina Thompson", "Chamique Holdsclaw"],
      explanation: "Lisa Leslie made WNBA history with the dunk on July 30, 2002.",
      sources: [wiki("Lisa_Leslie")],
    },
    timeline: {
      events: [
        ["The first Grand National is run at Aintree", 1839],
        ["The Boston Garden opens", 1928],
        ["Bill Russell becomes the Celtics' player-coach", 1966],
        ["The Detroit Shock win their first WNBA championship", 2003],
      ],
      sources: [wiki("1839_Grand_National"), wiki("Boston_Garden"), wiki("Bill_Russell"), wiki("2003_WNBA_Finals")],
    },
    overtime: {
      prompt: "Which country lost the men's FIFA World Cup final in 1974, 1978 and 2010?",
      answer: "Netherlands",
      wrong: ["Hungary", "Sweden", "Czechoslovakia"],
      explanation: "The Netherlands lost those finals to West Germany, Argentina and Spain, respectively.",
      sources: [wiki("Netherlands_national_football_team")],
    },
  }),

  puzzle(107, {
    scout: {
      clue: "The son of a former NFL quarterback, he starred at Texas Tech before Kansas City traded up to draft him in 2017; he went on to win three Super Bowl MVP awards by February 2024.",
      answer: "Patrick Mahomes",
      wrong: ["Josh Allen", "Baker Mayfield", "Deshaun Watson"],
      explanation: "Patrick Mahomes led the Chiefs to victory in Super Bowls LIV, LVII and LVIII.",
      sources: [wiki("Patrick_Mahomes")],
    },
    teammates: {
      athletes: ["Chris Webber", "Peja Stojaković"],
      answer: "Sacramento Kings",
      wrong: ["Phoenix Suns", "Utah Jazz", "Milwaukee Bucks"],
      explanation: "Webber and Stojaković starred for the Sacramento Kings team that reached the 2002 Western Conference finals.",
      sources: [wiki("2001–02_Sacramento_Kings_season"), wiki("Peja_Stojaković")],
    },
    replay: {
      clue: "With 35 seconds left in a December 2004 game against San Antonio, a Houston guard scores 13 straight points, finishing with a three-pointer to turn a deficit into a win.",
      answer: "Tracy McGrady",
      wrong: ["Yao Ming", "Vince Carter", "Paul Pierce"],
      explanation: "Tracy McGrady's burst gave the Rockets an 81–80 victory over the Spurs.",
      sources: [wiki("Tracy_McGrady")],
    },
    timeline: {
      events: [
        ["The first English cricket county championship is officially recognized", 1890],
        ["The Chicago Cardinals win the NFL championship", 1947],
        ["The American Football League plays its first season", 1960],
        ["The Carolina Panthers and Jacksonville Jaguars play their first NFL season", 1995],
      ],
      sources: [wiki("1890_County_Championship"), wiki("1947_NFL_Championship_Game"), wiki("1960_AFL_season"), wiki("1995_NFL_season")],
    },
    overtime: {
      prompt: "Which right winger scored 50 or more goals in each of his first nine NHL seasons?",
      answer: "Mike Bossy",
      wrong: ["Guy Lafleur", "Phil Esposito", "Jari Kurri"],
      explanation: "Mike Bossy reached 50 goals in every season from 1977–78 through 1985–86 with the New York Islanders.",
      sources: [wiki("Mike_Bossy")],
    },
  }),

  puzzle(108, {
    scout: {
      clue: "A Slovenian playmaker who won the EuroLeague title with Real Madrid as a teenager, he was drafted third overall in 2018 and became a star in Dallas.",
      answer: "Luka Dončić",
      wrong: ["Nikola Jokić", "Trae Young", "Bogdan Bogdanović"],
      explanation: "Luka Dončić was NBA Rookie of the Year in 2019 and led the Mavericks to the 2024 NBA Finals.",
      sources: [wiki("Luka_Dončić")],
    },
    teammates: {
      athletes: ["Jimmie Foxx", "Lefty Grove"],
      answer: "Philadelphia Athletics",
      wrong: ["St. Louis Cardinals", "Pittsburgh Pirates", "New York Giants"],
      explanation: "Foxx and Grove helped Connie Mack's Philadelphia Athletics win the World Series in 1929 and 1930.",
      sources: [wiki("Jimmie_Foxx"), wiki("Lefty_Grove")],
    },
    replay: {
      clue: "On home snow at the 1968 Winter Olympics in Grenoble, a French alpine skier wins all three men's events: downhill, slalom and giant slalom.",
      answer: "Jean-Claude Killy",
      wrong: ["Jean Vuarnet", "Guy Périllat", "Karl Schranz"],
      explanation: "Jean-Claude Killy swept the men's alpine skiing events at Grenoble.",
      sources: [wiki("Jean-Claude_Killy")],
    },
    timeline: {
      events: [
        ["Ireland plays its first rugby international, against England", 1875],
        ["Australia and New Zealand contest the first Bledisloe Cup", 1931],
        ["France wins its first Five Nations Grand Slam", 1968],
        ["The Super 12, later known as Super Rugby, begins", 1996],
      ],
      sources: [wiki("Ireland_national_rugby_union_team"), wiki("Bledisloe_Cup"), wiki("1968_Five_Nations_Championship"), wiki("1996_Super_12_season")],
    },
    overtime: {
      prompt: "Which Finnish runner won nine Olympic gold medals, including five at the 1924 Paris Games?",
      answer: "Paavo Nurmi",
      wrong: ["Lasse Virén", "Hannes Kolehmainen", "Ville Ritola"],
      explanation: "Paavo Nurmi, one of the 'Flying Finns', won his nine golds between 1920 and 1928.",
      sources: [wiki("Paavo_Nurmi")],
    },
  }),

  puzzle(109, {
    scout: {
      clue: "A tennis player with a Japanese mother and a Haitian father, she won four Grand Slam singles titles, starting with the 2018 US Open.",
      answer: "Naomi Osaka",
      wrong: ["Kimiko Date", "Emma Raducanu", "Sloane Stephens"],
      explanation: "Naomi Osaka won the US Open in 2018 and 2020 and the Australian Open in 2019 and 2021.",
      sources: [wiki("Naomi_Osaka")],
    },
    teammates: {
      athletes: ["Harry Kane", "Son Heung-min"],
      answer: "Tottenham Hotspur",
      wrong: ["Arsenal", "Chelsea", "Manchester City"],
      explanation: "Kane and Son formed a prolific partnership at Tottenham Hotspur, reaching the 2019 Champions League final together.",
      sources: [wiki("Harry_Kane"), wiki("Son_Heung-min")],
    },
    replay: {
      clue: "During the 1994 Winter Olympics in Lillehammer, an American figure skater competes just weeks after an attacker struck her on the knee, and she wins the silver medal.",
      answer: "Nancy Kerrigan",
      wrong: ["Michelle Kwan", "Kristi Yamaguchi", "Tonya Harding"],
      explanation: "Nancy Kerrigan finished second to Oksana Baiul at the 1994 Winter Olympics.",
      sources: [wiki("Nancy_Kerrigan"), wiki("Figure_skating_at_the_1994_Winter_Olympics")],
    },
    timeline: {
      events: [
        ["James J. Corbett beats John L. Sullivan for the heavyweight title", 1892],
        ["Jack Dempsey knocks out Jess Willard to win the heavyweight title", 1919],
        ["Ingemar Johansson knocks down Floyd Patterson seven times to win the heavyweight title", 1959],
        ["Claressa Shields wins Olympic boxing gold in London", 2012],
      ],
      sources: [wiki("James_J._Corbett_vs._John_L._Sullivan"), wiki("Jack_Dempsey_vs._Jess_Willard"), wiki("Floyd_Patterson_vs._Ingemar_Johansson"), wiki("Claressa_Shields")],
    },
    overtime: {
      prompt: "Which Canadiens goaltender won the Conn Smythe Trophy in 1971, before winning the Calder Trophy as rookie of the year the following season?",
      answer: "Ken Dryden",
      wrong: ["Tony Esposito", "Jacques Plante", "Glenn Hall"],
      explanation: "Ken Dryden won the Conn Smythe Trophy in 1971 before he had played a full NHL season.",
      sources: [wiki("Ken_Dryden")],
    },
  }),

  puzzle(110, {
    scout: {
      clue: "A Scottish driver nicknamed 'The Flying Scot', he won three Formula One world championships and became a leading campaigner for safety in motor racing.",
      answer: "Jackie Stewart",
      wrong: ["Jim Clark", "Graham Hill", "Stirling Moss"],
      explanation: "Jackie Stewart won his Formula One titles in 1969, 1971 and 1973.",
      sources: [wiki("Jackie_Stewart")],
    },
    teammates: {
      athletes: ["Lisa Leslie", "Candace Parker"],
      answer: "Los Angeles Sparks",
      wrong: ["Houston Comets", "Seattle Storm", "New York Liberty"],
      explanation: "Leslie and Parker played together for the Los Angeles Sparks in 2008 and 2009.",
      sources: [wiki("Lisa_Leslie"), wiki("Candace_Parker")],
    },
    replay: {
      clue: "At the 2012 London Olympics, an American gymnast who has just learned she missed out on a vault medal makes a tight-lipped, unimpressed face that becomes a widely shared meme.",
      answer: "McKayla Maroney",
      wrong: ["Gabby Douglas", "Aly Raisman", "Jordyn Wieber"],
      explanation: "McKayla Maroney's expression, after she fell on her second vault, became known as 'McKayla is not impressed'.",
      sources: [wiki("McKayla_Maroney")],
    },
    timeline: {
      events: [
        ["The first Tour de France mountain stage crosses the Pyrenees", 1910],
        ["Fausto Coppi wins the Giro d'Italia and Tour de France double", 1949],
        ["The Tour de France finishes on the Champs-Élysées for the first time", 1975],
        ["Egan Bernal becomes the first Colombian to win the Tour de France", 2019],
      ],
      sources: [wiki("1910_Tour_de_France"), wiki("1949_Tour_de_France"), wiki("1975_Tour_de_France"), wiki("2019_Tour_de_France")],
    },
    overtime: {
      prompt: "Which Italian driver won the first Formula One world championship race, the 1950 British Grand Prix?",
      answer: "Nino Farina",
      wrong: ["Juan Manuel Fangio", "Alberto Ascari", "Luigi Villoresi"],
      explanation: "Nino Farina won at Silverstone for Alfa Romeo and went on to take the 1950 drivers' title.",
      sources: [wiki("1950_British_Grand_Prix")],
    },
  }),
];
