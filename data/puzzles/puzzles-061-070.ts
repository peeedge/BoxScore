import { puzzle, wiki } from "./builders";

export const PUZZLES_061_070 = [
  puzzle(61, {
    scout: {
      clue: "Nicknamed 'The Cannibal' for his appetite for victories, this Belgian cyclist won the Tour de France five times and the Giro d'Italia five times.",
      answer: "Eddy Merckx",
      wrong: ["Bernard Hinault", "Jacques Anquetil", "Fausto Coppi"],
      explanation: "Eddy Merckx won 11 Grand Tours in all and was world road race champion three times.",
      sources: [wiki("Eddy_Merckx")],
    },
    teammates: {
      athletes: ["Mark McGwire", "José Canseco"],
      answer: "Oakland Athletics",
      wrong: ["St. Louis Cardinals", "Texas Rangers", "Toronto Blue Jays"],
      explanation: "McGwire and Canseco, the 'Bash Brothers', won the 1989 World Series with the Oakland Athletics. McGwire later played for St. Louis; Canseco moved on to Texas and Toronto.",
      sources: [wiki("Oakland_Athletics")],
    },
    replay: {
      clue: "Far ahead near the end of the snowboard cross final at the 2006 Turin Olympics, an American showboats with a grab on the second-to-last jump, falls, and settles for silver.",
      answer: "Lindsey Jacobellis",
      wrong: ["Kelly Clark", "Hannah Teter", "Gretchen Bleiler"],
      explanation: "Lindsey Jacobellis lost gold to Switzerland's Tanja Frieden, and finally won Olympic gold in 2022.",
      sources: [wiki("Lindsey_Jacobellis")],
    },
    timeline: {
      events: [
        ["The NHL cancels an entire season over a lockout", 2005],
        ["The Vegas Golden Knights win the Stanley Cup", 2023],
        ["Bobby Orr's flying goal wins the Stanley Cup", 1970],
        ["Wayne Gretzky is traded to Los Angeles", 1988],
      ],
      sources: [wiki("1970_Stanley_Cup_Final"), wiki("The_Trade_(ice_hockey)"), wiki("2004–05_NHL_lockout"), wiki("2023_Stanley_Cup_Final")],
    },
    overtime: {
      prompt: "Which team won the first College Football Playoff national championship, in January 2015?",
      answer: "Ohio State",
      wrong: ["Oregon", "Alabama", "Florida State"],
      explanation: "Ohio State beat Oregon 42–20 behind third-string quarterback Cardale Jones.",
      sources: [wiki("2015_College_Football_Playoff_National_Championship")],
    },
  }),

  puzzle(62, {
    scout: {
      clue: "Signed as a pitcher, this outfielder switched positions after a minor-league shoulder injury and spent 22 seasons with the St. Louis Cardinals. Brooklyn fans nicknamed him 'The Man', and he finished with 3,630 hits.",
      answer: "Stan Musial",
      wrong: ["Al Kaline", "Carl Yastrzemski", "Tony Gwynn"],
      explanation: "Stan Musial won three National League MVP awards and three World Series with the Cardinals.",
      sources: [wiki("Stan_Musial")],
    },
    teammates: {
      athletes: ["Tom Seaver", "Ed Kranepool"],
      answer: "New York Mets",
      wrong: ["Philadelphia Phillies", "Pittsburgh Pirates", "Montreal Expos"],
      explanation: "Seaver and Kranepool helped the 'Miracle' New York Mets win the 1969 World Series. Kranepool played his entire major league career for the Mets.",
      sources: [wiki("Tom_Seaver"), wiki("Ed_Kranepool")],
    },
    replay: {
      clue: "Lying on the ground during a 1998 World Cup match against Argentina, a young England midfielder kicks out at Diego Simeone and is sent off, making him a target of national anger.",
      answer: "David Beckham",
      wrong: ["Paul Scholes", "Michael Owen", "Alan Shearer"],
      explanation: "David Beckham was 23 when he was dismissed in Saint-Étienne, and England went on to lose the match on penalties.",
      sources: [wiki("David_Beckham"), wiki("1998_FIFA_World_Cup")],
    },
    timeline: {
      events: [
        ["Harvey Haddix loses a game after pitching 12 perfect innings", 1959],
        ["The Baltimore Colts win the NFL championship in sudden-death overtime", 1958],
        ["The first Solheim Cup", 1990],
        ["The first Milan–San Remo cycling race", 1907],
      ],
      sources: [wiki("Milan–San_Remo"), wiki("1958_NFL_Championship_Game"), wiki("Harvey_Haddix's_near-perfect_game"), wiki("Solheim_Cup")],
    },
    overtime: {
      prompt: "Which country became the first from Africa to reach a men's World Cup quarterfinal, in 1990?",
      answer: "Cameroon",
      wrong: ["Nigeria", "Senegal", "Ghana"],
      explanation: "Cameroon beat defending champion Argentina in the opening match of the 1990 World Cup before losing to England in the quarterfinals.",
      sources: [wiki("1990_FIFA_World_Cup")],
    },
  }),

  puzzle(63, {
    scout: {
      clue: "She learned tennis on the playgrounds of Harlem and in 1956 became the first Black player to win a Grand Slam title, at the French Championships. After retiring from tennis, she became the first Black woman to play on the LPGA Tour.",
      answer: "Althea Gibson",
      wrong: ["Alice Marble", "Maureen Connolly", "Margaret Osborne duPont"],
      explanation: "Althea Gibson won 11 Grand Slam titles in singles, doubles and mixed doubles.",
      sources: [wiki("Althea_Gibson")],
    },
    teammates: {
      athletes: ["Derrick Coleman", "Dražen Petrović"],
      answer: "New Jersey Nets",
      wrong: ["New York Knicks", "Indiana Pacers", "Washington Bullets"],
      explanation: "Coleman and Petrović played together for the New Jersey Nets in the early 1990s, before Petrović's death in a car accident in 1993.",
      sources: [wiki("Derrick_Coleman"), wiki("Dražen_Petrović")],
    },
    replay: {
      clue: "At the 1988 Winter Olympics in Calgary, an American figure skater wins gold in a close contest against Canada's Brian Orser, with both men performing military-themed programs.",
      answer: "Brian Boitano",
      wrong: ["Scott Hamilton", "Kurt Browning", "Viktor Petrenko"],
      explanation: "Brian Boitano won the men's singles title by taking the free skate, after the two rivals entered that portion effectively tied.",
      sources: [wiki("Brian_Boitano")],
    },
    timeline: {
      events: [
        ["The first Olympic basketball tournament", 1936],
        ["Monica Seles is stabbed on court in Hamburg", 1993],
        ["The Football Association is founded in London", 1863],
        ["Pelé scores his 1,000th career goal", 1969],
      ],
      sources: [wiki("The_Football_Association"), wiki("Basketball_at_the_1936_Summer_Olympics"), wiki("Pelé"), wiki("Monica_Seles")],
    },
    overtime: {
      prompt: "Which city hosted the 1928 Summer Olympics, the first to include women's track and field events?",
      answer: "Amsterdam",
      wrong: ["Antwerp", "Paris", "Stockholm"],
      explanation: "Amsterdam hosted the 1928 Games, where Betty Robinson won the first women's Olympic 100 meters.",
      sources: [wiki("1928_Summer_Olympics")],
    },
  }),

  puzzle(64, {
    scout: {
      clue: "The son of an NBA player, he spent part of his childhood in Italy and went straight from a Philadelphia-area high school to the pros in 1996. Nicknamed the 'Black Mamba', he won five championships in 20 seasons with one team.",
      answer: "Kobe Bryant",
      wrong: ["Tracy McGrady", "Kevin Garnett", "Allen Iverson"],
      explanation: "Kobe Bryant won five NBA titles with the Los Angeles Lakers and an Academy Award in 2018 for the animated short 'Dear Basketball'.",
      sources: [wiki("Kobe_Bryant")],
    },
    teammates: {
      athletes: ["Earl Campbell", "Dan Pastorini"],
      answer: "Houston Oilers",
      wrong: ["Dallas Cowboys", "Pittsburgh Steelers", "Cleveland Browns"],
      explanation: "Campbell and Pastorini led the Houston Oilers to the AFC Championship Game in the 1978 and 1979 seasons.",
      sources: [wiki("Earl_Campbell"), wiki("Dan_Pastorini")],
    },
    replay: {
      clue: "Late in a 1998 World Cup quarterfinal against Argentina, a Dutch striker controls a long pass with one touch, flicks the ball past a defender and volleys it into the corner for a 2–1 win.",
      answer: "Dennis Bergkamp",
      wrong: ["Patrick Kluivert", "Marc Overmars", "Edgar Davids"],
      explanation: "Dennis Bergkamp scored from Frank de Boer's pass in Marseille, a goal often ranked among the best in World Cup history.",
      sources: [wiki("Dennis_Bergkamp"), wiki("1998_FIFA_World_Cup")],
    },
    timeline: {
      events: [
        ["The first Baseball Hall of Fame class is elected", 1936],
        ["The first Little League World Series", 1947],
        ["Curling becomes an official Olympic medal sport", 1998],
        ["Breaking makes its Olympic debut in Paris", 2024],
      ],
      sources: [wiki("1936_Baseball_Hall_of_Fame_balloting"), wiki("Little_League_World_Series"), wiki("Curling_at_the_1998_Winter_Olympics"), wiki("Breaking_at_the_2024_Summer_Olympics")],
    },
    overtime: {
      prompt: "Which city hosted the 1920 Summer Olympics, where athletes took the Olympic oath for the first time?",
      answer: "Antwerp",
      wrong: ["Amsterdam", "Stockholm", "Paris"],
      explanation: "Antwerp hosted the first Games after World War I, and the five-ringed Olympic flag also flew there for the first time.",
      sources: [wiki("1920_Summer_Olympics")],
    },
  }),

  puzzle(65, {
    scout: {
      clue: "A third-round pick out of Notre Dame, this quarterback won all four Super Bowls he started and was the first player named Super Bowl MVP three times. His calm under pressure earned him a reputation as one of the game's greatest comeback quarterbacks.",
      answer: "Joe Montana",
      wrong: ["Troy Aikman", "Terry Bradshaw", "Steve Young"],
      explanation: "Joe Montana led Bill Walsh's 49ers to four Super Bowl wins and finished his career with the Kansas City Chiefs.",
      sources: [wiki("Joe_Montana")],
    },
    teammates: {
      athletes: ["Patrice Bergeron", "Zdeno Chára"],
      answer: "Boston Bruins",
      wrong: ["Montreal Canadiens", "Toronto Maple Leafs", "Buffalo Sabres"],
      explanation: "Chára captained the Boston Bruins to the 2011 Stanley Cup, and Bergeron scored the winning goal in Game 7. Bergeron spent his entire NHL career in Boston.",
      sources: [wiki("Patrice_Bergeron"), wiki("Zdeno_Chára")],
    },
    replay: {
      clue: "At the 1959 United States Grand Prix, a driver runs out of fuel on the final lap and pushes his car across the finish line, ending the race as Formula One world champion.",
      answer: "Jack Brabham",
      wrong: ["Stirling Moss", "Tony Brooks", "Bruce McLaren"],
      explanation: "Jack Brabham pushed his Cooper to a fourth-place finish at Sebring and won the first of his three world championships.",
      sources: [wiki("Jack_Brabham")],
    },
    timeline: {
      events: [
        ["The first Grey Cup", 1909],
        ["O. J. Simpson becomes the first to rush for 2,000 yards in an NFL season", 1973],
        ["The first Special Olympics", 1968],
        ["The first Formula One night race, in Singapore", 2008],
      ],
      sources: [wiki("Grey_Cup"), wiki("Special_Olympics"), wiki("O._J._Simpson"), wiki("2008_Singapore_Grand_Prix")],
    },
    overtime: {
      prompt: "Which manager won a record 3,731 games, nearly all of them with the Philadelphia Athletics?",
      answer: "Connie Mack",
      wrong: ["John McGraw", "Casey Stengel", "Joe McCarthy"],
      explanation: "Connie Mack managed the Athletics for 50 seasons, from 1901 to 1950, and won five World Series.",
      sources: [wiki("Connie_Mack")],
    },
  }),

  puzzle(66, {
    scout: {
      clue: "Nicknamed 'Der Kaiser', this elegant sweeper captained West Germany to the 1974 World Cup and managed the same national team to another title in 1990. He also won three straight European Cups with Bayern Munich.",
      answer: "Franz Beckenbauer",
      wrong: ["Gerd Müller", "Lothar Matthäus", "Karl-Heinz Rummenigge"],
      explanation: "Franz Beckenbauer won the Ballon d'Or in 1972 and 1976 and later played for the New York Cosmos.",
      sources: [wiki("Franz_Beckenbauer")],
    },
    teammates: {
      athletes: ["Henrik Larsson", "Chris Sutton"],
      answer: "Celtic",
      wrong: ["Rangers", "Aberdeen", "Hearts"],
      explanation: "Larsson and Sutton formed a prolific strike partnership as Celtic won three Scottish league titles under Martin O'Neill.",
      sources: [wiki("Henrik_Larsson"), wiki("Chris_Sutton")],
    },
    replay: {
      clue: "In 1968, a Dodgers pitcher throws six consecutive shutouts during a streak of 58 scoreless innings.",
      answer: "Don Drysdale",
      wrong: ["Bob Gibson", "Juan Marichal", "Don Sutton"],
      explanation: "Don Drysdale's scoreless-innings record stood until his fellow Dodger Orel Hershiser broke it 20 years later.",
      sources: [wiki("Don_Drysdale")],
    },
    timeline: {
      events: [
        ["The first Olympic flame is lit in Amsterdam", 1928],
        ["MLB lowers the pitcher's mound", 1969],
        ["Arsenal complete their unbeaten 'Invincibles' season", 2004],
        ["The first Iditarod Trail Sled Dog Race", 1973],
      ],
      sources: [wiki("Olympic_flame"), wiki("1969_Major_League_Baseball_season"), wiki("Iditarod_Trail_Sled_Dog_Race"), wiki("2003–04_Arsenal_F.C._season")],
    },
    overtime: {
      prompt: "Who won the first NBA Most Valuable Player Award, in the 1955–56 season?",
      answer: "Bob Pettit",
      wrong: ["Bill Russell", "Bob Cousy", "George Mikan"],
      explanation: "Bob Pettit of the St. Louis Hawks won the inaugural award and won it again in 1959.",
      sources: [wiki("Bob_Pettit")],
    },
  }),

  puzzle(67, {
    scout: {
      clue: "Nicknamed 'Lefty', although he writes with his right hand, this golfer won his first major at the 2004 Masters. In 2021, at age 50, he became the oldest winner of a men's major championship at the PGA Championship.",
      answer: "Phil Mickelson",
      wrong: ["Jim Furyk", "Fred Couples", "Davis Love III"],
      explanation: "Phil Mickelson won six majors but never the U.S. Open, where he finished runner-up six times.",
      sources: [wiki("Phil_Mickelson")],
    },
    teammates: {
      athletes: ["George Brett", "Frank White"],
      answer: "Kansas City Royals",
      wrong: ["Minnesota Twins", "Milwaukee Brewers", "Detroit Tigers"],
      explanation: "Brett and White both spent their entire major league careers with the Kansas City Royals and won the 1985 World Series together.",
      sources: [wiki("George_Brett"), wiki("Frank_White_(baseball)")],
    },
    replay: {
      clue: "During the 1972 Summit Series between Canada and the Soviet Union, a Canadian forward chops Valeri Kharlamov across the ankle with a two-handed slash, sidelining the Soviet star.",
      answer: "Bobby Clarke",
      wrong: ["Phil Esposito", "Yvan Cournoyer", "Brad Park"],
      explanation: "Bobby Clarke received a major penalty for the slash, which remains one of the most controversial moments of the Summit Series.",
      sources: [wiki("Bobby_Clarke"), wiki("1972_Summit_Series")],
    },
    timeline: {
      events: [
        ["The first Cy Young Award is presented", 1956],
        ["The New York Cosmos sign Pelé", 1975],
        ["The first Vasaloppet cross-country ski race", 1922],
        ["Missy Franklin wins four swimming golds at the London Olympics", 2012],
      ],
      sources: [wiki("Vasaloppet"), wiki("Cy_Young_Award"), wiki("New_York_Cosmos_(1970–1985)"), wiki("Missy_Franklin")],
    },
    overtime: {
      prompt: "Which country won the men's basketball gold medal at the 2004 Athens Olympics, beating the United States in the semifinals?",
      answer: "Argentina",
      wrong: ["Italy", "Lithuania", "Greece"],
      explanation: "Argentina, led by Manu Ginóbili, beat Italy in the final to win its first Olympic gold in men's basketball.",
      sources: [wiki("Basketball_at_the_2004_Summer_Olympics_–_Men's_tournament")],
    },
  }),

  puzzle(68, {
    scout: {
      clue: "She moved to England as a teenager to pursue racing, finished fourth in her first Indianapolis 500 in 2005, and three years later became the only woman to win an IndyCar race, in Japan. She later raced full time in NASCAR.",
      answer: "Danica Patrick",
      wrong: ["Lyn St. James", "Janet Guthrie", "Sarah Fisher"],
      explanation: "Danica Patrick won the 2008 Indy Japan 300 and took pole position for the 2013 Daytona 500.",
      sources: [wiki("Danica_Patrick")],
    },
    teammates: {
      athletes: ["Nikola Jokić", "Jamal Murray"],
      answer: "Denver Nuggets",
      wrong: ["Utah Jazz", "Portland Trail Blazers", "Phoenix Suns"],
      explanation: "Jokić and Murray led the Denver Nuggets to the 2023 NBA championship, with Jokić named Finals MVP.",
      sources: [wiki("Nikola_Jokić"), wiki("Jamal_Murray")],
    },
    replay: {
      clue: "A 17-year-old unseeded player dives across the grass at Wimbledon in 1985 and beats Kevin Curren to become the tournament's youngest men's singles champion.",
      answer: "Boris Becker",
      wrong: ["Stefan Edberg", "Mats Wilander", "Pat Cash"],
      explanation: "Boris Becker was the first unseeded man and the first German to win the Wimbledon singles title.",
      sources: [wiki("Boris_Becker"), wiki("1985_Wimbledon_Championships")],
    },
    timeline: {
      events: [
        ["The first Prix de l'Arc de Triomphe", 1920],
        ["The Astrodome opens in Houston", 1965],
        ["Wimbledon introduces tie-breaks", 1971],
        ["The first World Baseball Classic", 2006],
      ],
      sources: [wiki("Prix_de_l'Arc_de_Triomphe"), wiki("Tiebreak_(tennis)"), wiki("Astrodome"), wiki("2006_World_Baseball_Classic")],
    },
    overtime: {
      prompt: "Which club became the first from Britain to win the European Cup, in 1967?",
      answer: "Celtic",
      wrong: ["Manchester United", "Rangers", "Liverpool"],
      explanation: "Celtic's 'Lisbon Lions', all born in Scotland, beat Inter Milan 2–1 in the 1967 final.",
      sources: [wiki("1967_European_Cup_final")],
    },
  }),

  puzzle(69, {
    scout: {
      clue: "A point guard who went 114–4 at UConn, she was the first overall pick in the 2002 WNBA draft and spent her entire WNBA career in Seattle. She retired in 2022 as the league's all-time assist leader.",
      answer: "Sue Bird",
      wrong: ["Lindsay Whalen", "Becky Hammon", "Ticha Penicheiro"],
      explanation: "Sue Bird won four WNBA titles with the Seattle Storm and five Olympic gold medals.",
      sources: [wiki("Sue_Bird")],
    },
    teammates: {
      athletes: ["Fran Tarkenton", "Carl Eller"],
      answer: "Minnesota Vikings",
      wrong: ["Green Bay Packers", "Chicago Bears", "Detroit Lions"],
      explanation: "Tarkenton and Eller reached three Super Bowls together with the Minnesota Vikings in the 1970s.",
      sources: [wiki("Fran_Tarkenton"), wiki("Carl_Eller")],
    },
    replay: {
      clue: "After losing the 800 meters to his British rival Steve Ovett at the 1980 Moscow Olympics, a runner reverses the result days later by winning gold in the 1,500 meters.",
      answer: "Sebastian Coe",
      wrong: ["Steve Cram", "Jürgen Straub", "Mike Boit"],
      explanation: "Sebastian Coe, who had described his 800-meter race as 'the worst tactical race of my life', beat Ovett in the 1,500 meters and defended that title in 1984.",
      sources: [wiki("Sebastian_Coe")],
    },
    timeline: {
      events: [
        ["The first World Netball Championship", 1963],
        ["Helmets become mandatory in the NFL", 1943],
        ["The Quebec Nordiques become the Colorado Avalanche", 1995],
        ["The first Laver Cup", 2017],
      ],
      sources: [wiki("Netball_World_Cup"), wiki("Football_helmet"), wiki("Quebec_Nordiques"), wiki("2017_Laver_Cup")],
    },
    overtime: {
      prompt: "Which team won the 1920 championship of the American Professional Football Association, the league that became the NFL?",
      answer: "Akron Pros",
      wrong: ["Canton Bulldogs", "Chicago Cardinals", "Dayton Triangles"],
      explanation: "The Akron Pros went 8–0–3 and were awarded the first league title in 1920.",
      sources: [wiki("1920_APFA_season")],
    },
  }),

  puzzle(70, {
    scout: {
      clue: "After five seasons with the Hokkaido Nippon-Ham Fighters, this two-way star came to Major League Baseball in 2018. In 2024 he became the first major leaguer with 50 home runs and 50 stolen bases in a season.",
      answer: "Shohei Ohtani",
      wrong: ["Yoshinobu Yamamoto", "Hideki Matsui", "Mike Trout"],
      explanation: "Shohei Ohtani reached the 50–50 mark in his first season with the Los Angeles Dodgers, who won the World Series that year.",
      sources: [wiki("Shohei_Ohtani")],
    },
    teammates: {
      athletes: ["Jarome Iginla", "Miikka Kiprusoff"],
      answer: "Calgary Flames",
      wrong: ["Edmonton Oilers", "Vancouver Canucks", "Ottawa Senators"],
      explanation: "Iginla captained the Calgary Flames to the 2004 Stanley Cup Final, with Kiprusoff in goal.",
      sources: [wiki("Jarome_Iginla"), wiki("Miikka_Kiprusoff")],
    },
    replay: {
      clue: "With India struggling against Zimbabwe at the 1983 Cricket World Cup, the Indian captain scores an unbeaten 175 to rescue his team, which goes on to win the tournament.",
      answer: "Kapil Dev",
      wrong: ["Sunil Gavaskar", "Mohinder Amarnath", "Ravi Shastri"],
      explanation: "Kapil Dev scored his 175 off 138 balls at Royal Tunbridge Wells and lifted the World Cup at Lord's a week later.",
      sources: [wiki("Kapil_Dev")],
    },
    timeline: {
      events: [
        ["The first Australian Open, then the Australasian Championships", 1905],
        ["Judo debuts at the Summer Olympics in Tokyo", 1964],
        ["Red and yellow cards are introduced at the World Cup", 1970],
        ["The NFL adopts a salary cap", 1994],
      ],
      sources: [wiki("1905_Australasian_Championships"), wiki("Judo_at_the_1964_Summer_Olympics"), wiki("1970_FIFA_World_Cup"), wiki("NFL_salary_cap")],
    },
    overtime: {
      prompt: "Which outfielder won baseball's Triple Crown in 1967, the last major leaguer to do so until Miguel Cabrera in 2012?",
      answer: "Carl Yastrzemski",
      wrong: ["Frank Robinson", "Harmon Killebrew", "Al Kaline"],
      explanation: "Carl Yastrzemski led the American League in batting average, home runs and RBIs as the Boston Red Sox won the 1967 pennant.",
      sources: [wiki("Carl_Yastrzemski")],
    },
  }),
];
