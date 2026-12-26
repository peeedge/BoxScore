import { puzzle, wiki } from "./builders";

export const PUZZLES_071_080 = [
  puzzle(71, {
    scout: {
      clue: "He made his Serie A debut for Parma at 17 and moved to Juventus in 2001 for what was then a world-record fee for a goalkeeper. He conceded only two goals in the tournament as Italy won the 2006 World Cup.",
      answer: "Gianluigi Buffon",
      wrong: ["Dino Zoff", "Iker Casillas", "Peter Schmeichel"],
      explanation: "Gianluigi Buffon retired in 2023 with more Serie A appearances than any other player.",
      sources: [wiki("Gianluigi_Buffon")],
    },
    teammates: {
      athletes: ["Francesco Totti", "Daniele De Rossi"],
      answer: "AS Roma",
      wrong: ["Lazio", "Napoli", "Fiorentina"],
      explanation: "Totti spent his entire senior career at AS Roma, and De Rossi played alongside him there for 16 seasons. The pair won the 2006 World Cup with Italy.",
      sources: [wiki("Francesco_Totti"), wiki("Daniele_De_Rossi")],
    },
    replay: {
      clue: "In the final seconds of the 1960 NFL Championship Game, an Eagles linebacker tackles Green Bay's Jim Taylor and stays on top of him until time expires, securing a 17–13 win.",
      answer: "Chuck Bednarik",
      wrong: ["Sam Huff", "Joe Schmidt", "Dick Lane"],
      explanation: "Chuck Bednarik, who played 58 minutes of the game, told Taylor, 'You can get up now, Jim, this game is over.'",
      sources: [wiki("Chuck_Bednarik")],
    },
    timeline: {
      events: [
        ["The first Penn Relays", 1895],
        ["CCNY wins both the NCAA and NIT basketball tournaments", 1950],
        ["The US Open moves to Flushing Meadows", 1978],
        ["Neymar joins Paris Saint-Germain for a world-record fee", 2017],
      ],
      sources: [wiki("Penn_Relays"), wiki("1949–50_CCNY_Beavers_men's_basketball_team"), wiki("1978_US_Open_(tennis)"), wiki("Neymar")],
    },
    overtime: {
      prompt: "Which country won the first Olympic gold medal in baseball when the sport made its debut as an official medal event, in 1992?",
      answer: "Cuba",
      wrong: ["Japan", "United States", "Dominican Republic"],
      explanation: "Cuba beat Chinese Taipei in the final at the 1992 Barcelona Olympics.",
      sources: [wiki("Baseball_at_the_1992_Summer_Olympics")],
    },
  }),

  puzzle(72, {
    scout: {
      clue: "A gunslinging quarterback from Southern Mississippi, he won three consecutive NFL MVP awards from 1995 to 1997. He started 297 consecutive regular-season games, an NFL record for a quarterback.",
      answer: "Brett Favre",
      wrong: ["Dan Marino", "John Elway", "Warren Moon"],
      explanation: "Brett Favre spent most of his career with the Green Bay Packers, winning Super Bowl XXXI, and later played for the Jets and Vikings.",
      sources: [wiki("Brett_Favre")],
    },
    teammates: {
      athletes: ["Brandon Webb", "Stephen Drew"],
      answer: "Arizona Diamondbacks",
      wrong: ["San Diego Padres", "Colorado Rockies", "Milwaukee Brewers"],
      explanation: "Webb won the 2006 National League Cy Young Award with the Arizona Diamondbacks, where Drew was the starting shortstop.",
      sources: [wiki("Brandon_Webb"), wiki("Stephen_Drew")],
    },
    replay: {
      clue: "On November 15, 1960, a Lakers forward scores 71 points and grabs 25 rebounds against the New York Knicks, becoming the first NBA player to score more than 70 in a game.",
      answer: "Elgin Baylor",
      wrong: ["Bob Pettit", "Jerry West", "Oscar Robertson"],
      explanation: "Elgin Baylor held the single-game scoring record until Wilt Chamberlain scored 100 points in 1962.",
      sources: [wiki("Elgin_Baylor")],
    },
    timeline: {
      events: [
        ["Don Bradman scores 334 runs in a Test match at Leeds", 1930],
        ["The Boston Red Sox become the last MLB team to integrate", 1959],
        ["The Ryder Cup expands to include continental Europe", 1979],
        ["The first FedEx Cup", 2007],
      ],
      sources: [wiki("1930_Ashes_series"), wiki("Pumpsie_Green"), wiki("1979_Ryder_Cup"), wiki("FedEx_Cup")],
    },
    overtime: {
      prompt: "Which city hosted the 1988 Winter Olympics?",
      answer: "Calgary",
      wrong: ["Sarajevo", "Albertville", "Lake Placid"],
      explanation: "Calgary hosted the 1988 Winter Games, where the Jamaican bobsled team made its Olympic debut.",
      sources: [wiki("1988_Winter_Olympics")],
    },
  }),

  puzzle(73, {
    scout: {
      clue: "This Dutch cyclist won world titles in road racing and cyclo-cross at age 19, then took Olympic gold in the points race in Beijing and in the road race in London.",
      answer: "Marianne Vos",
      wrong: ["Annemiek van Vleuten", "Anna van der Breggen", "Leontien van Moorsel"],
      explanation: "Marianne Vos has won world championships in cyclo-cross, road racing, track cycling and gravel racing.",
      sources: [wiki("Marianne_Vos")],
    },
    teammates: {
      athletes: ["Dominique Wilkins", "Spud Webb"],
      answer: "Atlanta Hawks",
      wrong: ["Washington Bullets", "Charlotte Hornets", "Philadelphia 76ers"],
      explanation: "Wilkins and Webb were teammates on the Atlanta Hawks, and Webb, at 5-foot-7, beat Wilkins in the 1986 Slam Dunk Contest.",
      sources: [wiki("Dominique_Wilkins"), wiki("Spud_Webb")],
    },
    replay: {
      clue: "Two years after retiring, a Belgian player returns to tennis and wins the 2009 US Open while still unranked, beating both Williams sisters along the way.",
      answer: "Kim Clijsters",
      wrong: ["Justine Henin", "Maria Sharapova", "Lindsay Davenport"],
      explanation: "Kim Clijsters beat Caroline Wozniacki in the final, in only her third tournament after her comeback.",
      sources: [wiki("Kim_Clijsters")],
    },
    timeline: {
      events: [
        ["The first Memorial Cup", 1919],
        ["Emil Zátopek wins three distance golds in Helsinki", 1952],
        ["Dan Marino throws 48 touchdown passes in a season", 1984],
        ["The first Dubai World Cup horse race", 1996],
      ],
      sources: [wiki("1919_Memorial_Cup"), wiki("Emil_Zátopek"), wiki("Dan_Marino"), wiki("Dubai_World_Cup")],
    },
    overtime: {
      prompt: "Which discus thrower won gold at four consecutive Olympic Games, from 1956 to 1968?",
      answer: "Al Oerter",
      wrong: ["Parry O'Brien", "Jay Silvester", "Mac Wilkins"],
      explanation: "Al Oerter set an Olympic record with his winning throw at each of those four Games.",
      sources: [wiki("Al_Oerter")],
    },
  }),

  puzzle(74, {
    scout: {
      clue: "Coached by Juan Carlos Ferrero, this Spaniard won his first Grand Slam at the 2022 US Open and became the youngest male world No. 1 at the time. The next year he ended Novak Djokovic's run at Wimbledon by beating him in a five-set final.",
      answer: "Carlos Alcaraz",
      wrong: ["Jannik Sinner", "Daniil Medvedev", "Casper Ruud"],
      explanation: "Carlos Alcaraz was 19 when he reached No. 1 in 2022.",
      sources: [wiki("Carlos_Alcaraz")],
    },
    teammates: {
      athletes: ["Joe Theismann", "John Riggins"],
      answer: "Washington Redskins",
      wrong: ["Dallas Cowboys", "Philadelphia Eagles", "New York Giants"],
      explanation: "Theismann and Riggins won Super Bowl XVII together with the Washington Redskins, with Riggins named MVP.",
      sources: [wiki("Joe_Theismann"), wiki("John_Riggins")],
    },
    replay: {
      clue: "In 1952, an American open-water swimmer gives up in thick fog while trying to cross from Catalina Island, only to learn she was about a mile from shore. She completes the crossing two months later.",
      answer: "Florence Chadwick",
      wrong: ["Gertrude Ederle", "Diana Nyad", "Lynne Cox"],
      explanation: "Florence Chadwick was also the first woman to swim across the English Channel in both directions.",
      sources: [wiki("Florence_Chadwick")],
    },
    timeline: {
      events: [
        ["The first Spengler Cup ice hockey tournament", 1923],
        ["The PGA Championship changes from match play to stroke play", 1958],
        ["Rickey Henderson breaks Lou Brock's career stolen-base record", 1991],
        ["The Los Angeles Rams return to Los Angeles from St. Louis", 2016],
      ],
      sources: [wiki("Spengler_Cup"), wiki("1958_PGA_Championship"), wiki("Rickey_Henderson"), wiki("Los_Angeles_Rams")],
    },
    overtime: {
      prompt: "Which country finished as runner-up to France at the 2018 FIFA World Cup?",
      answer: "Croatia",
      wrong: ["Belgium", "England", "Uruguay"],
      explanation: "Croatia, captained by Luka Modrić, lost the final 4–2 in Moscow.",
      sources: [wiki("2018_FIFA_World_Cup_final")],
    },
  }),

  puzzle(75, {
    scout: {
      clue: "A promising swimmer from St. Croix, he turned to basketball after a hurricane destroyed the island's only Olympic-sized pool. Nicknamed 'The Big Fundamental', he won five NBA titles in 19 seasons with San Antonio.",
      answer: "Tim Duncan",
      wrong: ["Kevin Garnett", "David Robinson", "Pau Gasol"],
      explanation: "Tim Duncan was the first overall pick in 1997 and won three NBA Finals MVP awards with the Spurs.",
      sources: [wiki("Tim_Duncan")],
    },
    teammates: {
      athletes: ["Bernie Federko", "Brett Hull"],
      answer: "St. Louis Blues",
      wrong: ["Chicago Blackhawks", "Minnesota North Stars", "Los Angeles Kings"],
      explanation: "Federko and Hull played together for the St. Louis Blues in the late 1980s, before Federko finished his career in Detroit.",
      sources: [wiki("Bernie_Federko"), wiki("Brett_Hull")],
    },
    replay: {
      clue: "After Ivory Coast qualifies for its first World Cup in October 2005, the team captain takes the microphone in the dressing room and begs both sides of his country's civil war to lay down their arms.",
      answer: "Didier Drogba",
      wrong: ["Yaya Touré", "Samuel Eto'o", "George Weah"],
      explanation: "Didier Drogba's televised appeal was followed by a ceasefire, and the national team later played a match in the rebel-held city of Bouaké.",
      sources: [wiki("Didier_Drogba")],
    },
    timeline: {
      events: [
        ["The Women's Tennis Association is founded", 1973],
        ["The first Olympic volleyball tournaments", 1964],
        ["The first Federation Cup, now the Billie Jean King Cup", 1963],
        ["Italy joins the Six Nations rugby championship", 2000],
      ],
      sources: [wiki("Women's_Tennis_Association"), wiki("Volleyball_at_the_1964_Summer_Olympics"), wiki("Billie_Jean_King_Cup"), wiki("2000_Six_Nations_Championship")],
    },
    overtime: {
      prompt: "Which golfer won 11 consecutive tournaments on the PGA Tour in 1945?",
      answer: "Byron Nelson",
      wrong: ["Ben Hogan", "Sam Snead", "Jimmy Demaret"],
      explanation: "Byron Nelson won 18 PGA Tour events in 1945, including a streak of 11 in a row.",
      sources: [wiki("Byron_Nelson")],
    },
  }),

  puzzle(76, {
    scout: {
      clue: "In 2008 she became the first American woman to win an Olympic medal in judo. She went on to become the first woman signed by the UFC, finishing many of her fights with an armbar.",
      answer: "Ronda Rousey",
      wrong: ["Holly Holm", "Amanda Nunes", "Cris Cyborg"],
      explanation: "Ronda Rousey was the UFC's inaugural women's bantamweight champion and later wrestled for WWE.",
      sources: [wiki("Ronda_Rousey")],
    },
    teammates: {
      athletes: ["Eusébio", "Mário Coluna"],
      answer: "Benfica",
      wrong: ["Porto", "Sporting CP", "Real Madrid"],
      explanation: "Eusébio and Coluna won the 1962 European Cup together with Benfica, beating Real Madrid in the final.",
      sources: [wiki("Eusébio"), wiki("Mário_Coluna")],
    },
    replay: {
      clue: "A week after the death of his lifelong teacher, Harvey Penick, a Texan golfer wins the 1995 Masters, and his emotional victory is celebrated by fans along the 18th fairway.",
      answer: "Ben Crenshaw",
      wrong: ["Davis Love III", "Tom Kite", "Fred Couples"],
      explanation: "Ben Crenshaw won his second Masters, 11 years after his first, and helped carry Penick's casket at his funeral.",
      sources: [wiki("Ben_Crenshaw"), wiki("1995_Masters_Tournament")],
    },
    timeline: {
      events: [
        ["Gene Tunney beats Jack Dempsey in the 'Long Count' fight", 1927],
        ["Cassius Clay announces he is joining the Nation of Islam", 1964],
        ["The first World Table Tennis Championships", 1926],
        ["Floyd Mayweather retires undefeated at 50–0", 2017],
      ],
      sources: [wiki("1926_World_Table_Tennis_Championships"), wiki("Gene_Tunney"), wiki("Muhammad_Ali"), wiki("Floyd_Mayweather_Jr.")],
    },
    overtime: {
      prompt: "Which was the first American-based NHL team to win the Stanley Cup, in 1929?",
      answer: "Boston Bruins",
      wrong: ["New York Rangers", "Detroit Cougars", "Chicago Black Hawks"],
      explanation: "The Boston Bruins swept the New York Rangers in two games to win the 1929 Stanley Cup.",
      sources: [wiki("1929_Stanley_Cup_Final")],
    },
  }),

  puzzle(77, {
    scout: {
      clue: "She made her club debut at age 12 and went on to captain Japan to the 2011 Women's World Cup, winning both the Golden Ball and the Golden Boot at that tournament.",
      answer: "Homare Sawa",
      wrong: ["Aya Miyama", "Saki Kumagai", "Marta"],
      explanation: "Homare Sawa was named FIFA Women's World Player of the Year in 2011.",
      sources: [wiki("Homare_Sawa")],
    },
    teammates: {
      athletes: ["Evan Longoria", "Carl Crawford"],
      answer: "Tampa Bay Rays",
      wrong: ["Florida Marlins", "Baltimore Orioles", "Toronto Blue Jays"],
      explanation: "Longoria and Crawford helped the Tampa Bay Rays reach the 2008 World Series.",
      sources: [wiki("Evan_Longoria"), wiki("Carl_Crawford")],
    },
    replay: {
      clue: "In overtime of Game 5 of the 1951 Stanley Cup Final, a Toronto defenseman scores the championship-winning goal. Four months later, he disappears when the small plane he is traveling in vanishes in northern Ontario.",
      answer: "Bill Barilko",
      wrong: ["Ted Kennedy", "Max Bentley", "Turk Broda"],
      explanation: "Bill Barilko's remains were found in 1962, the year Toronto ended its Stanley Cup drought.",
      sources: [wiki("Bill_Barilko")],
    },
    timeline: {
      events: [
        ["The first Bundesliga season begins", 1963],
        ["The first Thomas Cup badminton tournament", 1948],
        ["The first J.League season in Japan", 1993],
        ["The first Olympic beach volleyball tournament", 1996],
      ],
      sources: [wiki("Thomas_Cup"), wiki("1963–64_Bundesliga"), wiki("1993_J.League"), wiki("Beach_volleyball_at_the_1996_Summer_Olympics")],
    },
    overtime: {
      prompt: "Which country finished first in the gold-medal table at the 2008 Summer Olympics?",
      answer: "China",
      wrong: ["United States", "Russia", "Great Britain"],
      explanation: "China finished first in gold medals at its home Olympics, while the United States won the most medals overall.",
      sources: [wiki("2008_Summer_Olympics_medal_table")],
    },
  }),

  puzzle(78, {
    scout: {
      clue: "Taken first overall in 1983, this Stanford quarterback refused to play for the team that drafted him and forced a trade to Denver. He lost three Super Bowls before winning back-to-back titles in his final two seasons.",
      answer: "John Elway",
      wrong: ["Jim Kelly", "Dan Fouts", "Phil Simms"],
      explanation: "John Elway was named MVP of Super Bowl XXXIII and later became Denver's general manager.",
      sources: [wiki("John_Elway")],
    },
    teammates: {
      athletes: ["Vince Carter", "Tracy McGrady"],
      answer: "Toronto Raptors",
      wrong: ["Chicago Bulls", "Cleveland Cavaliers", "Indiana Pacers"],
      explanation: "Carter and McGrady played together for the Toronto Raptors from 1998 to 2000. Both later also played for Orlando and Atlanta.",
      sources: [wiki("Vince_Carter"), wiki("Tracy_McGrady")],
    },
    replay: {
      clue: "At the 1948 Winter Olympics in St. Moritz, a 17-year-old American figure skater lands the first double axel in competition and wins the gold medal.",
      answer: "Dick Button",
      wrong: ["Hayes Alan Jenkins", "David Jenkins", "Scott Hamilton"],
      explanation: "Dick Button won Olympic gold again in 1952, where he introduced the triple loop.",
      sources: [wiki("Dick_Button")],
    },
    timeline: {
      events: [
        ["The first Winter Olympic alpine skiing events", 1936],
        ["Ice dancing debuts at the Winter Olympics", 1976],
        ["The NHL makes helmets mandatory for new players", 1979],
        ["The first Vendée Globe solo sailing race", 1989],
      ],
      sources: [wiki("Alpine_skiing_at_the_1936_Winter_Olympics"), wiki("Figure_skating_at_the_1976_Winter_Olympics"), wiki("Hockey_helmet"), wiki("1989–1990_Vendée_Globe")],
    },
    overtime: {
      prompt: "Which driver won the Formula One world championship in 1985, 1986, 1989 and 1993, and was nicknamed 'The Professor'?",
      answer: "Alain Prost",
      wrong: ["Nigel Mansell", "Nelson Piquet", "Niki Lauda"],
      explanation: "Alain Prost won three of his titles with McLaren and his fourth with Williams.",
      sources: [wiki("Alain_Prost")],
    },
  }),

  puzzle(79, {
    scout: {
      clue: "A University of Texas graduate from Dallas, he reached world No. 1 in March 2022 and won his first major at the Masters a month later. In 2024 he won a second Masters and Olympic gold in Paris.",
      answer: "Scottie Scheffler",
      wrong: ["Xander Schauffele", "Jon Rahm", "Collin Morikawa"],
      explanation: "Scottie Scheffler added the PGA Championship and the Open Championship in 2025.",
      sources: [wiki("Scottie_Scheffler")],
    },
    teammates: {
      athletes: ["Ryan Getzlaf", "Corey Perry"],
      answer: "Anaheim Ducks",
      wrong: ["San Jose Sharks", "Los Angeles Kings", "Nashville Predators"],
      explanation: "Getzlaf and Perry, both drafted in 2003, won the 2007 Stanley Cup together with the Anaheim Ducks.",
      sources: [wiki("Ryan_Getzlaf"), wiki("Corey_Perry")],
    },
    replay: {
      clue: "During the Great Depression, a boxer who had worked on the docks to support his family upsets Max Baer in 1935 to win the world heavyweight title.",
      answer: "James J. Braddock",
      wrong: ["Jack Sharkey", "Primo Carnera", "Joe Louis"],
      explanation: "James J. Braddock earned the nickname 'Cinderella Man' from sportswriter Damon Runyon.",
      sources: [wiki("James_J._Braddock")],
    },
    timeline: {
      events: [
        ["The first Walker Cup amateur golf match", 1922],
        ["An arbitration ruling brings free agency to Major League Baseball", 1975],
        ["Rhythmic gymnastics debuts at the Los Angeles Olympics", 1984],
        ["Karate makes its Olympic debut in Tokyo", 2021],
      ],
      sources: [wiki("Walker_Cup"), wiki("Seitz_decision"), wiki("Gymnastics_at_the_1984_Summer_Olympics_–_Women's_rhythmic_individual_all-around"), wiki("Karate_at_the_2020_Summer_Olympics")],
    },
    overtime: {
      prompt: "Which Texas-bred horse won the Triple Crown in 1946 after overcoming a serious foot injury as a young horse?",
      answer: "Assault",
      wrong: ["Count Fleet", "Whirlaway", "Citation"],
      explanation: "Assault overcame a serious foot injury to win the 1946 Triple Crown.",
      sources: [wiki("Assault_(horse)")],
    },
  }),

  puzzle(80, {
    scout: {
      clue: "Born Walker Smith Jr., this boxer held the world welterweight title from 1946 to 1951 and then won the middleweight title five times. Many historians rank him as the greatest pound-for-pound fighter ever.",
      answer: "Sugar Ray Robinson",
      wrong: ["Sugar Ray Leonard", "Henry Armstrong", "Jake LaMotta"],
      explanation: "Sugar Ray Robinson fought professionally from 1940 to 1965 and was an inaugural member of the International Boxing Hall of Fame.",
      sources: [wiki("Sugar_Ray_Robinson")],
    },
    teammates: {
      athletes: ["Juninho Pernambucano", "Grégory Coupet"],
      answer: "Olympique Lyonnais",
      wrong: ["Marseille", "Monaco", "Paris Saint-Germain"],
      explanation: "Juninho and Coupet were key players as Olympique Lyonnais won seven consecutive French league titles from 2002 to 2008.",
      sources: [wiki("Juninho_Pernambucano"), wiki("Grégory_Coupet")],
    },
    replay: {
      clue: "After being sent off against Crystal Palace in January 1995, a Manchester United forward launches a kung-fu-style kick at a spectator who had shouted abuse at him.",
      answer: "Eric Cantona",
      wrong: ["Roy Keane", "Mark Hughes", "Paul Ince"],
      explanation: "Eric Cantona was banned for eight months, and at a later press conference he delivered his cryptic remark about seagulls and trawlers.",
      sources: [wiki("Eric_Cantona")],
    },
    timeline: {
      events: [
        ["The first World Handball Championship", 1938],
        ["The first Olympic table tennis tournament", 1988],
        ["Maradona moves from Barcelona to Napoli", 1984],
        ["Tiger Woods wins the Masters after years of injury", 2019],
      ],
      sources: [wiki("Handball"), wiki("Diego_Maradona"), wiki("Table_tennis_at_the_1988_Summer_Olympics"), wiki("2019_Masters_Tournament")],
    },
    overtime: {
      prompt: "Which city hosted the 1992 Summer Olympics?",
      answer: "Barcelona",
      wrong: ["Madrid", "Seville", "Atlanta"],
      explanation: "Barcelona hosted the 1992 Summer Games, beating Paris, Belgrade and other cities in the bidding.",
      sources: [wiki("1992_Summer_Olympics")],
    },
  }),
];
