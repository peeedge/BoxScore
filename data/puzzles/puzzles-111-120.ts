import { puzzle, wiki } from "./builders";

export const PUZZLES_111_120 = [
  puzzle(111, {
    scout: {
      clue: "A towering outfielder from Fresno State, this Yankee set an American League record with 62 home runs in 2022.",
      answer: "Aaron Judge",
      wrong: ["Giancarlo Stanton", "Mike Trout", "Bryce Harper"],
      explanation: "Aaron Judge hit 62 home runs in 2022, passing Roger Maris's American League mark, and was named AL MVP.",
      sources: [wiki("Aaron_Judge")],
    },
    teammates: {
      athletes: ["Javier Zanetti", "Giuseppe Bergomi"],
      answer: "Inter Milan",
      wrong: ["AC Milan", "Juventus", "AS Roma"],
      explanation: "Bergomi and Zanetti both spent their entire Italian club careers at Inter Milan, and their time there overlapped in the mid-1990s.",
      sources: [wiki("Javier_Zanetti"), wiki("Giuseppe_Bergomi")],
    },
    replay: {
      clue: "On Thanksgiving Day 1993, a Dallas defender touches a blocked field goal attempt that was heading wide, keeping the ball alive and allowing Miami to kick the winning field goal.",
      answer: "Leon Lett",
      wrong: ["Charles Haley", "Ken Norton Jr.", "Jimmie Jones"],
      explanation: "Leon Lett's mistake gave the Dolphins a 16–14 win, nine months after he had fumbled a Super Bowl recovery before reaching the end zone.",
      sources: [wiki("Leon_Lett")],
    },
    timeline: {
      events: [
        ["The first Test match in India is played", 1933],
        ["Len Hutton scores 364 against Australia", 1938],
        ["Garry Sobers hits six sixes in an over", 1968],
        ["Australia wins the Cricket World Cup under Ricky Ponting", 2007],
      ],
      sources: [wiki("1933–34_MCC_tour_of_India"), wiki("Len_Hutton"), wiki("Garry_Sobers"), wiki("2007_Cricket_World_Cup")],
    },
    overtime: {
      prompt: "Which Sri Lankan off-spinner retired in 2010 with a then-record 800 Test wickets?",
      answer: "Muttiah Muralitharan",
      wrong: ["Shane Warne", "Anil Kumble", "Courtney Walsh"],
      explanation: "Muttiah Muralitharan took his 800th Test wicket in his final Test match, against India.",
      sources: [wiki("Muttiah_Muralitharan")],
    },
  }),

  puzzle(112, {
    scout: {
      clue: "A ferocious middle linebacker from the University of Illinois, he spent his entire career with the Chicago Bears from 1965 to 1973, and a trophy for the top linebacker now bears his name.",
      answer: "Dick Butkus",
      wrong: ["Ray Nitschke", "Jack Lambert", "Mike Singletary"],
      explanation: "Dick Butkus was named to eight Pro Bowls and entered the Pro Football Hall of Fame in 1979.",
      sources: [wiki("Dick_Butkus")],
    },
    teammates: {
      athletes: ["Ryan Howard", "Chase Utley"],
      answer: "Philadelphia Phillies",
      wrong: ["New York Mets", "Atlanta Braves", "Pittsburgh Pirates"],
      explanation: "Howard and Utley helped the Philadelphia Phillies win the 2008 World Series.",
      sources: [wiki("Ryan_Howard"), wiki("Chase_Utley")],
    },
    replay: {
      clue: "In Game 7 of the 1991 World Series, a Minnesota pitcher throws ten shutout innings against Atlanta, and Gene Larkin drives in the winning run in the bottom of the tenth.",
      answer: "Jack Morris",
      wrong: ["Scott Erickson", "John Smoltz", "Tom Glavine"],
      explanation: "Jack Morris pitched a complete-game shutout and was named World Series MVP.",
      sources: [wiki("1991_World_Series"), wiki("Jack_Morris")],
    },
    timeline: {
      events: [
        ["Senda Berenson introduces basketball rules for women", 1892],
        ["The Harlem Globetrotters defeat the Minneapolis Lakers", 1948],
        ["The Philadelphia 76ers win 68 games behind Wilt Chamberlain", 1967],
        ["The San Antonio Spurs draft Tim Duncan", 1997],
      ],
      sources: [wiki("Senda_Berenson"), wiki("Harlem_Globetrotters"), wiki("1966–67_Philadelphia_76ers_season"), wiki("1997_NBA_draft")],
    },
    overtime: {
      prompt: "Which school did Adolph Rupp coach to four NCAA men's basketball championships between 1948 and 1958?",
      answer: "Kentucky",
      wrong: ["Kansas", "Indiana", "North Carolina"],
      explanation: "Kentucky won NCAA titles under Adolph Rupp in 1948, 1949, 1951 and 1958.",
      sources: [wiki("Adolph_Rupp")],
    },
  }),

  puzzle(113, {
    scout: {
      clue: "A French forward from Bondy, he broke through at Monaco, scored in the 2018 World Cup final at age 19, and joined Real Madrid in 2024.",
      answer: "Kylian Mbappé",
      wrong: ["Antoine Griezmann", "Ousmane Dembélé", "Erling Haaland"],
      explanation: "Kylian Mbappé scored a hat-trick in the 2022 World Cup final, although France lost to Argentina on penalties.",
      sources: [wiki("Kylian_Mbappé")],
    },
    teammates: {
      athletes: ["Mike Conley", "Marc Gasol"],
      answer: "Memphis Grizzlies",
      wrong: ["Houston Rockets", "Denver Nuggets", "Phoenix Suns"],
      explanation: "Conley and Gasol were the core of the Memphis Grizzlies' 'Grit and Grind' teams, which reached the 2013 Western Conference finals.",
      sources: [wiki("Mike_Conley"), wiki("Marc_Gasol")],
    },
    replay: {
      clue: "In a sudden-death playoff at the 1987 Masters, a home-state golfer holes a long chip from beside the 11th green to beat Greg Norman.",
      answer: "Larry Mize",
      wrong: ["Seve Ballesteros", "Ben Crenshaw", "Curtis Strange"],
      explanation: "Larry Mize, from Augusta, Georgia, won his only major championship with that chip.",
      sources: [wiki("1987_Masters_Tournament"), wiki("Larry_Mize")],
    },
    timeline: {
      events: [
        ["The first Australasian tennis championships are held", 1905],
        ["Don Budge wins the calendar-year Grand Slam", 1938],
        ["The Original 9 break away to form a separate women's tennis tour", 1970],
        ["Arthur Ashe Stadium opens as the home of the US Open", 1997],
      ],
      sources: [wiki("1905_Australasian_Championships"), wiki("Don_Budge"), wiki("Original_9"), wiki("Arthur_Ashe_Stadium")],
    },
    overtime: {
      prompt: "Which American became the first woman to win all four Grand Slam singles titles in one calendar year, in 1953?",
      answer: "Maureen Connolly",
      wrong: ["Doris Hart", "Althea Gibson", "Louise Brough"],
      explanation: "Maureen Connolly, nicknamed 'Little Mo', completed the Grand Slam at the 1953 US Championships.",
      sources: [wiki("Maureen_Connolly")],
    },
  }),

  puzzle(114, {
    scout: {
      clue: "A Brazilian forward who rose to fame at Santos, he formed the 'MSN' attacking trio at Barcelona and moved to Paris Saint-Germain in 2017 for a world-record transfer fee.",
      answer: "Neymar",
      wrong: ["Kaká", "Ronaldinho", "Philippe Coutinho"],
      explanation: "Neymar moved from Barcelona to Paris Saint-Germain for €222 million.",
      sources: [wiki("Neymar")],
    },
    teammates: {
      athletes: ["Joe Namath", "Don Maynard"],
      answer: "New York Jets",
      wrong: ["Buffalo Bills", "Miami Dolphins", "New England Patriots"],
      explanation: "Namath threw to Maynard for the New York Jets, and the pair won Super Bowl III together.",
      sources: [wiki("Joe_Namath"), wiki("Don_Maynard")],
    },
    replay: {
      clue: "In the 2010 World Cup quarterfinal between England and Germany, an England midfielder's shot hits the crossbar and bounces well over the goal line, but no goal is awarded.",
      answer: "Frank Lampard",
      wrong: ["Steven Gerrard", "Wayne Rooney", "Jermain Defoe"],
      explanation: "Frank Lampard's disallowed goal came in a 4–1 defeat, and goal-line technology was introduced at the following World Cup.",
      sources: [wiki("2010_FIFA_World_Cup"), wiki("Frank_Lampard")],
    },
    timeline: {
      events: [
        ["The Sheffield Rules of football are drawn up", 1857],
        ["Real Madrid is founded", 1902],
        ["North Korea beats Italy at the World Cup", 1966],
        ["Zambia wins the Africa Cup of Nations", 2012],
      ],
      sources: [wiki("Sheffield_Rules"), wiki("Real_Madrid_CF"), wiki("1966_FIFA_World_Cup"), wiki("2012_Africa_Cup_of_Nations_final")],
    },
    overtime: {
      prompt: "Which country became the first African nation to reach a men's FIFA World Cup semifinal, in 2022?",
      answer: "Morocco",
      wrong: ["Senegal", "Cameroon", "Ghana"],
      explanation: "Morocco beat Spain and Portugal before losing to France in the 2022 semifinals.",
      sources: [wiki("Morocco_national_football_team")],
    },
  }),

  puzzle(115, {
    scout: {
      clue: "A lawyer from Atlanta, this amateur golfer retired from competition at 28 and later helped design and found Augusta National Golf Club.",
      answer: "Bobby Jones",
      wrong: ["Francis Ouimet", "Chick Evans", "Walter Travis"],
      explanation: "Bobby Jones co-founded Augusta National with Clifford Roberts, and the club hosted its first tournament in 1934.",
      sources: [wiki("Bobby_Jones_(golfer)")],
    },
    teammates: {
      athletes: ["Aleksander Barkov", "Jonathan Huberdeau"],
      answer: "Florida Panthers",
      wrong: ["Tampa Bay Lightning", "Ottawa Senators", "Boston Bruins"],
      explanation: "Barkov and Huberdeau spent a decade together with the Florida Panthers before Huberdeau was traded to Calgary in 2022.",
      sources: [wiki("Aleksander_Barkov"), wiki("Jonathan_Huberdeau")],
    },
    replay: {
      clue: "In May 1994, a New York Rangers captain publicly guarantees a win in Game 6 of the Eastern Conference finals against New Jersey, then scores a natural hat-trick in the third period.",
      answer: "Mark Messier",
      wrong: ["Brian Leetch", "Adam Graves", "Mike Richter"],
      explanation: "Mark Messier's guarantee came true, and the Rangers went on to win the Stanley Cup.",
      sources: [wiki("Mark_Messier"), wiki("1994_Stanley_Cup_playoffs")],
    },
    timeline: {
      events: [
        ["The first Liège–Bastogne–Liège cycling race is held", 1892],
        ["Gino Bartali wins the Tour de France ten years after his first victory", 1948],
        ["Jacques Anquetil wins his fifth Tour de France", 1964],
        ["The first UCI Mountain Bike World Championships are held", 1990],
      ],
      sources: [wiki("Liège–Bastogne–Liège"), wiki("1948_Tour_de_France"), wiki("1964_Tour_de_France"), wiki("1990_UCI_Mountain_Bike_World_Championships")],
    },
    overtime: {
      prompt: "Which French cyclist became the first to win three consecutive Tour de France titles, from 1953 to 1955?",
      answer: "Louison Bobet",
      wrong: ["Jacques Anquetil", "Laurent Fignon", "Bernard Thévenet"],
      explanation: "Louison Bobet won the Tour de France in 1953, 1954 and 1955.",
      sources: [wiki("Louison_Bobet")],
    },
  }),

  puzzle(116, {
    scout: {
      clue: "The Dutch son of a former Formula One driver, he became the youngest driver to start a Formula One race in 2015 and won his first world title with Red Bull six years later.",
      answer: "Max Verstappen",
      wrong: ["Charles Leclerc", "Lando Norris", "Carlos Sainz Jr."],
      explanation: "Max Verstappen beat Lewis Hamilton to the 2021 championship at the final race in Abu Dhabi.",
      sources: [wiki("Max_Verstappen")],
    },
    teammates: {
      athletes: ["Diana Taurasi", "Penny Taylor"],
      answer: "Phoenix Mercury",
      wrong: ["Minnesota Lynx", "Indiana Fever", "Connecticut Sun"],
      explanation: "Taurasi and Taylor won three WNBA championships together with the Phoenix Mercury, in 2007, 2009 and 2014.",
      sources: [wiki("Diana_Taurasi"), wiki("Penny_Taylor")],
    },
    replay: {
      clue: "At the 1976 Japanese Grand Prix in pouring rain, the reigning world champion withdraws after two laps, allowing James Hunt to overtake him in the standings and win the title.",
      answer: "Niki Lauda",
      wrong: ["Clay Regazzoni", "Jody Scheckter", "Emerson Fittipaldi"],
      explanation: "Niki Lauda, still recovering from his crash at the Nürburgring, chose to abandon the dangerous race.",
      sources: [wiki("1976_Japanese_Grand_Prix"), wiki("Niki_Lauda")],
    },
    timeline: {
      events: [
        ["The first French Grand Prix is held", 1906],
        ["Malcolm Campbell sets a land speed record above 300 mph", 1935],
        ["Stirling Moss wins the Mille Miglia", 1955],
        ["The first Formula One race is held in China", 2004],
      ],
      sources: [wiki("1906_French_Grand_Prix"), wiki("Malcolm_Campbell"), wiki("1955_Mille_Miglia"), wiki("2004_Chinese_Grand_Prix")],
    },
    overtime: {
      prompt: "Which Australian won five consecutive 500cc motorcycle world championships from 1994 to 1998?",
      answer: "Mick Doohan",
      wrong: ["Wayne Gardner", "Casey Stoner", "Kevin Schwantz"],
      explanation: "Mick Doohan won all five of his 500cc titles riding for Honda.",
      sources: [wiki("Mick_Doohan")],
    },
  }),

  puzzle(117, {
    scout: {
      clue: "Nicknamed 'The Badger', this French cyclist won the Tour de France five times and retired in 1986 after a tense final Tour alongside his teammate Greg LeMond.",
      answer: "Bernard Hinault",
      wrong: ["Jacques Anquetil", "Laurent Fignon", "Louison Bobet"],
      explanation: "Bernard Hinault won the Tour de France in 1978, 1979, 1981, 1982 and 1985.",
      sources: [wiki("Bernard_Hinault")],
    },
    teammates: {
      athletes: ["Daniel Alfredsson", "Erik Karlsson"],
      answer: "Ottawa Senators",
      wrong: ["Montreal Canadiens", "Buffalo Sabres", "Vancouver Canucks"],
      explanation: "Alfredsson and Karlsson played together for the Ottawa Senators from 2009 until Alfredsson left for Detroit in 2013.",
      sources: [wiki("Daniel_Alfredsson"), wiki("Erik_Karlsson")],
    },
    replay: {
      clue: "At the 2016 Rio Olympics, an American swimmer wags her finger at rival Yulia Efimova, who had been linked to doping, after beating her in the 100-meter breaststroke semifinal.",
      answer: "Lilly King",
      wrong: ["Katie Meili", "Jessica Hardy", "Rebecca Soni"],
      explanation: "Lilly King went on to win gold in the 100-meter breaststroke, ahead of Efimova.",
      sources: [wiki("Lilly_King")],
    },
    timeline: {
      events: [
        ["Matthew Webb completes the first recorded swim across the English Channel", 1875],
        ["Duke Kahanamoku wins the Olympic 100-meter freestyle in Stockholm", 1912],
        ["Kornelia Ender wins four swimming gold medals in Montreal", 1976],
        ["The first FINA short-course world championships are held", 1993],
      ],
      sources: [wiki("Matthew_Webb"), wiki("Duke_Kahanamoku"), wiki("Kornelia_Ender"), wiki("1993_FINA_Short_Course_World_Championships")],
    },
    overtime: {
      prompt: "Which Australian won Olympic gold in the men's 1,500-meter freestyle in both 1992 and 1996?",
      answer: "Kieren Perkins",
      wrong: ["Grant Hackett", "Ian Thorpe", "Daniel Kowalski"],
      explanation: "Kieren Perkins won the 1,500-meter freestyle in Barcelona and Atlanta.",
      sources: [wiki("Kieren_Perkins")],
    },
  }),

  puzzle(118, {
    scout: {
      clue: "A defensive wizard from Grand Rapids, Michigan, this boxer won a bronze medal at the 1996 Olympics and retired from professional boxing in 2017 with a record of 50–0.",
      answer: "Floyd Mayweather Jr.",
      wrong: ["Oscar De La Hoya", "Sugar Ray Leonard", "Pernell Whitaker"],
      explanation: "Floyd Mayweather Jr. won world titles in five weight classes and beat Conor McGregor in 2017.",
      sources: [wiki("Floyd_Mayweather_Jr.")],
    },
    teammates: {
      athletes: ["Shaquille O'Neal", "Anfernee Hardaway"],
      answer: "Orlando Magic",
      wrong: ["Chicago Bulls", "Utah Jazz", "Seattle SuperSonics"],
      explanation: "O'Neal and Hardaway took the Orlando Magic to the 1995 NBA Finals, where they lost to Houston.",
      sources: [wiki("1995_NBA_Finals"), wiki("Anfernee_Hardaway")],
    },
    replay: {
      clue: "In March 1973, a heavyweight contender breaks Muhammad Ali's jaw and wins a split decision in San Diego.",
      answer: "Ken Norton",
      wrong: ["George Foreman", "Joe Frazier", "Larry Holmes"],
      explanation: "Ken Norton handed Ali only the second defeat of his professional career.",
      sources: [wiki("Muhammad_Ali_vs._Ken_Norton")],
    },
    timeline: {
      events: [
        ["Lord Stanley donates the trophy that becomes the Stanley Cup", 1892],
        ["The Montreal Canadiens are founded", 1909],
        ["Maurice Richard's suspension sparks the Richard Riot", 1955],
        ["The Winnipeg Jets relocate to Phoenix", 1996],
      ],
      sources: [wiki("Stanley_Cup"), wiki("Montreal_Canadiens"), wiki("Richard_Riot"), wiki("Arizona_Coyotes")],
    },
    overtime: {
      prompt: "Which middleweight defended his world title 12 times between 1980 and 1987 before losing a split decision to Sugar Ray Leonard?",
      answer: "Marvin Hagler",
      wrong: ["Thomas Hearns", "Jake LaMotta", "Carlos Monzón"],
      explanation: "Marvin Hagler retired after his 1987 defeat by Sugar Ray Leonard.",
      sources: [wiki("Marvin_Hagler")],
    },
  }),

  puzzle(119, {
    scout: {
      clue: "A bronze medalist at the 1984 Olympics, this Atlanta boxer became the undisputed cruiserweight champion and then the first four-time heavyweight world champion.",
      answer: "Evander Holyfield",
      wrong: ["Riddick Bowe", "Lennox Lewis", "Michael Moorer"],
      explanation: "Evander Holyfield won the heavyweight title by knocking out Buster Douglas in 1990 and regained versions of it several times.",
      sources: [wiki("Evander_Holyfield")],
    },
    teammates: {
      athletes: ["Frank de Boer", "Patrick Kluivert"],
      answer: "Ajax",
      wrong: ["Porto", "Feyenoord", "Benfica"],
      explanation: "De Boer and Kluivert won the 1995 Champions League together with Ajax, when Kluivert scored the winning goal in the final.",
      sources: [wiki("1995_UEFA_Champions_League_final"), wiki("Frank_de_Boer")],
    },
    replay: {
      clue: "In the 1978 World Cup final in Buenos Aires, an Argentine forward scores twice, including the opening goal of extra time, against the Netherlands.",
      answer: "Mario Kempes",
      wrong: ["Daniel Passarella", "Leopoldo Luque", "Rob Rensenbrink"],
      explanation: "Mario Kempes finished the 1978 World Cup as its top scorer with six goals.",
      sources: [wiki("1978_FIFA_World_Cup_final"), wiki("Mario_Kempes")],
    },
    timeline: {
      events: [
        ["The first edition of the Copa del Rey is played", 1903],
        ["The Mitropa Cup begins as a Central European club competition", 1927],
        ["Steaua București wins the European Cup", 1986],
        ["The first FIFA U-20 World Championship is held", 1977],
      ],
      sources: [wiki("1903_Copa_del_Rey_final"), wiki("1927_Mitropa_Cup"), wiki("1986_European_Cup_final"), wiki("1977_FIFA_World_Youth_Championship")],
    },
    overtime: {
      prompt: "Which Uruguayan club won the inaugural Copa Libertadores in 1960?",
      answer: "Peñarol",
      wrong: ["Nacional", "Santos", "River Plate"],
      explanation: "Peñarol beat Olimpia of Paraguay in the two-legged final.",
      sources: [wiki("1960_Copa_Libertadores")],
    },
  }),

  puzzle(120, {
    scout: {
      clue: "A gymnast from Fairmont, West Virginia, trained by Béla and Márta Károlyi, she became the first American woman to win the Olympic all-around title.",
      answer: "Mary Lou Retton",
      wrong: ["Shannon Miller", "Cathy Rigby", "Kim Zmeskal"],
      explanation: "Mary Lou Retton won all-around gold at the 1984 Los Angeles Olympics after scoring a perfect 10 on her final vault.",
      sources: [wiki("Mary_Lou_Retton")],
    },
    teammates: {
      athletes: ["Billy Bremner", "Norman Hunter"],
      answer: "Leeds United",
      wrong: ["Everton", "Arsenal", "Newcastle United"],
      explanation: "Bremner and Hunter were mainstays of the Leeds United side that won the English league title in 1969 and 1974.",
      sources: [wiki("Billy_Bremner"), wiki("Norman_Hunter")],
    },
    replay: {
      clue: "In March 1993, a Pittsburgh captain returns to the ice on the same day as his final radiation treatment for Hodgkin lymphoma and records a goal and an assist in Philadelphia.",
      answer: "Mario Lemieux",
      wrong: ["Jaromír Jágr", "Ron Francis", "Kevin Stevens"],
      explanation: "Mario Lemieux went on to win the Hart Trophy and the scoring title that season.",
      sources: [wiki("Mario_Lemieux")],
    },
    timeline: {
      events: [
        ["The Amateur Athletic Union is founded in the United States", 1888],
        ["Ice dancing makes its Olympic debut", 1976],
        ["The Soviet women win their first Olympic team gymnastics title", 1952],
        ["Carly Patterson wins the Olympic all-around title", 2004],
      ],
      sources: [wiki("Amateur_Athletic_Union"), wiki("Figure_skating_at_the_1976_Winter_Olympics"), wiki("Gymnastics_at_the_1952_Summer_Olympics"), wiki("Carly_Patterson")],
    },
    overtime: {
      prompt: "Which city hosted the 1952 Winter Olympics?",
      answer: "Oslo",
      wrong: ["Cortina d'Ampezzo", "St. Moritz", "Innsbruck"],
      explanation: "Oslo hosted the 1952 Winter Olympics, the first Winter Games held in Scandinavia.",
      sources: [wiki("1952_Winter_Olympics")],
    },
  }),
];
