import { puzzle, wiki } from "./builders";

export const PUZZLES_121_130 = [
  puzzle(121, {
    scout: {
      clue: "An Oakland-born leadoff man known for his deep crouch at the plate, this outfielder played for nine franchises and retired holding MLB's career records for stolen bases and runs.",
      answer: "Rickey Henderson",
      wrong: ["Lou Brock", "Tim Raines", "Vince Coleman"],
      explanation: "Rickey Henderson finished his 25-season career with 1,406 stolen bases and 2,295 runs.",
      sources: [wiki("Rickey_Henderson")],
    },
    teammates: {
      athletes: ["Steve Nash", "Amar'e Stoudemire"],
      answer: "Phoenix Suns",
      wrong: ["New York Knicks", "Los Angeles Lakers", "Miami Heat"],
      explanation: "Nash and Stoudemire led the high-scoring 'Seven Seconds or Less' Phoenix Suns. Stoudemire later played for the Knicks and Heat, and Nash finished his career with the Lakers.",
      sources: [wiki("Phoenix_Suns")],
    },
    replay: {
      clue: "Before Game 6 of the 1991 World Series, a Minnesota center fielder tells his teammates to jump on his back; he then robs a home run with a leaping catch and wins the game with an 11th-inning homer.",
      answer: "Kirby Puckett",
      wrong: ["Chuck Knoblauch", "Shane Mack", "Dan Gladden"],
      explanation: "Kirby Puckett's home run off Charlie Leibrandt forced a seventh game, which the Twins also won.",
      sources: [wiki("Kirby_Puckett"), wiki("1991_World_Series")],
    },
    timeline: {
      events: [
        ["The NBA introduces the shot clock", 1954],
        ["The first FA Cup final is played", 1872],
        ["The first NHL Winter Classic is held", 2008],
        ["The first 24 Hours of Le Mans takes place", 1923],
      ],
      sources: [wiki("Shot_clock"), wiki("1872_FA_Cup_final"), wiki("2008_NHL_Winter_Classic"), wiki("1923_24_Hours_of_Le_Mans")],
    },
    overtime: {
      prompt: "Which player received the most votes in the first Baseball Hall of Fame election, held in 1936?",
      answer: "Ty Cobb",
      wrong: ["Babe Ruth", "Honus Wagner", "Walter Johnson"],
      explanation: "Ty Cobb was named on 222 of 226 ballots, ahead of Babe Ruth, Honus Wagner, Christy Mathewson and Walter Johnson.",
      sources: [wiki("1936_Baseball_Hall_of_Fame_balloting")],
    },
  }),

  puzzle(122, {
    scout: {
      clue: "Known early on for neon outfits and long hair, this Las Vegas native won all four Grand Slam singles titles and an Olympic gold medal over the course of his career.",
      answer: "Andre Agassi",
      wrong: ["Jim Courier", "Michael Chang", "Pete Sampras"],
      explanation: "Andre Agassi completed his career Golden Slam by winning the 1999 French Open, three years after taking Olympic gold in Atlanta.",
      sources: [wiki("Andre_Agassi")],
    },
    teammates: {
      athletes: ["Bob Feller", "Lou Boudreau"],
      answer: "Cleveland Indians",
      wrong: ["Detroit Tigers", "Chicago White Sox", "St. Louis Browns"],
      explanation: "Bob Feller and Lou Boudreau won the 1948 World Series together with the Cleveland Indians, with Boudreau serving as player-manager. Boudreau later played for the Boston Red Sox.",
      sources: [wiki("1948_Cleveland_Indians_season")],
    },
    replay: {
      clue: "In the final seconds of extra time in a 2010 World Cup quarterfinal, a Uruguayan striker deliberately handles a goal-bound header on the line and is sent off; Ghana then misses the penalty.",
      answer: "Luis Suárez",
      wrong: ["Edinson Cavani", "Diego Forlán", "Diego Godín"],
      explanation: "Luis Suárez's handball saved Uruguay, who went on to win the shootout against Ghana.",
      sources: [wiki("2010_FIFA_World_Cup_knockout_stage"), wiki("Luis_Suárez")],
    },
    timeline: {
      events: [
        ["The first women's Olympic marathon is run", 1984],
        ["The American League adopts the designated hitter", 1973],
        ["Women first compete at the Olympic Games", 1900],
        ["Skateboarding and surfing make their Olympic debuts", 2021],
      ],
      sources: [wiki("Athletics_at_the_1984_Summer_Olympics_–_Women's_marathon"), wiki("Designated_hitter"), wiki("1900_Summer_Olympics"), wiki("2020_Summer_Olympics")],
    },
    overtime: {
      prompt: "Which country won the 1996 Cricket World Cup, its first title in the tournament?",
      answer: "Sri Lanka",
      wrong: ["India", "Pakistan", "West Indies"],
      explanation: "Sri Lanka, a co-host, beat Australia in the final in Lahore to win the 1996 Cricket World Cup.",
      sources: [wiki("1996_Cricket_World_Cup")],
    },
  }),

  puzzle(123, {
    scout: {
      clue: "Taken first overall out of LSU in 1992, this dominant center won four NBA titles and three straight Finals MVP awards, while also releasing rap albums and starring in movies.",
      answer: "Shaquille O'Neal",
      wrong: ["David Robinson", "Hakeem Olajuwon", "Patrick Ewing"],
      explanation: "Shaquille O'Neal won three consecutive championships with the Lakers from 2000 to 2002 and a fourth with Miami in 2006.",
      sources: [wiki("Shaquille_O'Neal")],
    },
    teammates: {
      athletes: ["Scott Niedermayer", "Scott Stevens"],
      answer: "New Jersey Devils",
      wrong: ["Anaheim Ducks", "Washington Capitals", "St. Louis Blues"],
      explanation: "Niedermayer and Stevens anchored the defense of the New Jersey Devils' Stanley Cup teams in 1995, 2000 and 2003. Niedermayer later joined Anaheim; Stevens had played for Washington and St. Louis.",
      sources: [wiki("New_Jersey_Devils")],
    },
    replay: {
      clue: "At the 1991 World Championships in Tokyo, an American long jumper sails 8.95 meters on his final attempt, breaking a world record that had stood since 1968.",
      answer: "Mike Powell",
      wrong: ["Carl Lewis", "Larry Myricks", "Joe DeLoach"],
      explanation: "Mike Powell's final jump surpassed Bob Beamon's long-standing world record.",
      sources: [wiki("Mike_Powell"), wiki("1991_World_Championships_in_Athletics_–_Men's_long_jump")],
    },
    timeline: {
      events: [
        ["Australia II wins the America's Cup", 1983],
        ["The Bosman ruling transforms European soccer transfers", 1995],
        ["The first Test match in cricket is played", 1877],
        ["The Indian Premier League plays its inaugural season", 2008],
      ],
      sources: [wiki("1983_America's_Cup"), wiki("Bosman_ruling"), wiki("Test_cricket"), wiki("2008_Indian_Premier_League")],
    },
    overtime: {
      prompt: "Which franchise won the 1951 NBA championship, led by Bob Davies and Arnie Risen?",
      answer: "Rochester Royals",
      wrong: ["Syracuse Nationals", "Minneapolis Lakers", "New York Knicks"],
      explanation: "The Rochester Royals beat the New York Knicks in seven games in the 1951 NBA Finals. The franchise later became the Sacramento Kings.",
      sources: [wiki("1951_NBA_Finals")],
    },
  }),

  puzzle(124, {
    scout: {
      clue: "A fierce pass rusher out of North Carolina, this linebacker won both Defensive Rookie of the Year and Defensive Player of the Year in 1981 and spent his whole career with one team.",
      answer: "Lawrence Taylor",
      wrong: ["Rickey Jackson", "Andre Tippett", "Jack Lambert"],
      explanation: "Lawrence Taylor played all 13 of his NFL seasons for the New York Giants and won two Super Bowls.",
      sources: [wiki("Lawrence_Taylor")],
    },
    teammates: {
      athletes: ["Robin Yount", "Paul Molitor"],
      answer: "Milwaukee Brewers",
      wrong: ["Toronto Blue Jays", "Minnesota Twins", "Chicago Cubs"],
      explanation: "Yount and Molitor reached the 1982 World Series together with the Milwaukee Brewers. Yount spent his entire career there, while Molitor later played for Toronto and Minnesota.",
      sources: [wiki("1982_Milwaukee_Brewers_season")],
    },
    replay: {
      clue: "After allowing nine goals in a December 1995 game, a Montreal goaltender tells the team's president he has played his last game for the Canadiens; four days later he is traded to Colorado.",
      answer: "Patrick Roy",
      wrong: ["Ken Dryden", "Jacques Plante", "Carey Price"],
      explanation: "Patrick Roy won the Stanley Cup with Colorado that same season and captured another with the Avalanche in 2001.",
      sources: [wiki("Patrick_Roy")],
    },
    timeline: {
      events: [
        ["The first Paralympic Games are held in Rome", 1960],
        ["The forward pass is legalized in American football", 1906],
        ["The first Ballon d'Or is awarded", 1956],
        ["Major League Baseball begins regular-season interleague play", 1997],
      ],
      sources: [wiki("1960_Summer_Paralympics"), wiki("Forward_pass"), wiki("1956_Ballon_d'Or"), wiki("Interleague_play")],
    },
    overtime: {
      prompt: "Which club won the 1991 European Cup, beating Marseille on penalties in Bari?",
      answer: "Red Star Belgrade",
      wrong: ["Steaua Bucharest", "Sampdoria", "Dynamo Kyiv"],
      explanation: "Red Star Belgrade drew 0–0 with Marseille and won the shootout 5–3.",
      sources: [wiki("1991_European_Cup_final")],
    },
  }),

  puzzle(125, {
    scout: {
      clue: "This Brazilian forward was named FIFA World Player of the Year five years in a row from 2006 and became the all-time leading scorer in Women's World Cup history.",
      answer: "Marta",
      wrong: ["Cristiane", "Birgit Prinz", "Sam Kerr"],
      explanation: "Marta scored her 17th Women's World Cup goal in 2019, extending her record at the tournament.",
      sources: [wiki("Marta_(footballer)")],
    },
    teammates: {
      athletes: ["Otto Graham", "Marion Motley"],
      answer: "Cleveland Browns",
      wrong: ["Pittsburgh Steelers", "Detroit Lions", "Los Angeles Rams"],
      explanation: "Graham and Motley won championships together with the Cleveland Browns in the AAFC and the NFL. Motley finished his career with Pittsburgh.",
      sources: [wiki("Cleveland_Browns")],
    },
    replay: {
      clue: "At the 1998 U.S. Women's Open, a 20-year-old South Korean takes off her shoes and socks to play a shot from the water, then wins an 18-hole playoff.",
      answer: "Se Ri Pak",
      wrong: ["Karrie Webb", "Juli Inkster", "Laura Davies"],
      explanation: "Se Ri Pak beat Jenny Chuasiriporn in the playoff for her first major, inspiring a generation of South Korean golfers.",
      sources: [wiki("Se_Ri_Pak"), wiki("1998_U.S._Women's_Open")],
    },
    timeline: {
      events: [
        ["The NHL expands from six teams to twelve", 1967],
        ["The first Giro d'Italia is held", 1909],
        ["The U.S. Open becomes the first Grand Slam to pay men and women equally", 1973],
        ["The first X Games are held", 1995],
      ],
      sources: [wiki("1967_NHL_expansion"), wiki("1909_Giro_d'Italia"), wiki("1973_US_Open_(tennis)"), wiki("1995_Extreme_Games")],
    },
    overtime: {
      prompt: "Which quarterback led the NFL in passing, punting and interceptions in the same season, 1943?",
      answer: "Sammy Baugh",
      wrong: ["Sid Luckman", "Otto Graham", "Bob Waterfield"],
      explanation: "Sammy Baugh led the league in all three categories while playing for Washington in 1943.",
      sources: [wiki("Sammy_Baugh")],
    },
  }),

  puzzle(126, {
    scout: {
      clue: "This Swedish golfer won 10 major championships and shot a 13-under-par 59 during an LPGA Tour round in 2001.",
      answer: "Annika Sörenstam",
      wrong: ["Karrie Webb", "Lorena Ochoa", "Se Ri Pak"],
      explanation: "Annika Sörenstam shot her 59 at the Standard Register Ping, becoming only the second woman to break 60 on the LPGA Tour.",
      sources: [wiki("Annika_Sörenstam")],
    },
    teammates: {
      athletes: ["Alan Shearer", "Rob Lee"],
      answer: "Newcastle United",
      wrong: ["Blackburn Rovers", "Southampton", "Derby County"],
      explanation: "Shearer and Lee played together for Newcastle United in the late 1990s, reaching the 1998 and 1999 FA Cup finals. Shearer had previously played for Southampton and Blackburn.",
      sources: [wiki("Newcastle_United_F.C.")],
    },
    replay: {
      clue: "In the eighth round of a 1980 welterweight rematch in New Orleans, the challenger turns away from Sugar Ray Leonard and quits, saying 'No más'.",
      answer: "Roberto Durán",
      wrong: ["Thomas Hearns", "Marvin Hagler", "Wilfred Benítez"],
      explanation: "Roberto Durán had beaten Leonard five months earlier in Montreal; this time Leonard's movement and taunting wore him down.",
      sources: [wiki("Sugar_Ray_Leonard_vs._Roberto_Durán_II")],
    },
    timeline: {
      events: [
        ["The first Stanley Cup is awarded", 1893],
        ["Frank Robinson becomes MLB's first Black manager", 1975],
        ["The All-American Girls Professional Baseball League begins play", 1943],
        ["The first regular-season NFL game is played in London", 2007],
      ],
      sources: [wiki("1893_Stanley_Cup_Finals"), wiki("Frank_Robinson"), wiki("All-American_Girls_Professional_Baseball_League"), wiki("NFL_International_Series")],
    },
    overtime: {
      prompt: "Which city hosted the 1912 Summer Olympics?",
      answer: "Stockholm",
      wrong: ["Antwerp", "Berlin", "Amsterdam"],
      explanation: "Stockholm hosted the 1912 Games, which added the pentathlon and decathlon to the Olympic program.",
      sources: [wiki("1912_Summer_Olympics")],
    },
  }),

  puzzle(127, {
    scout: {
      clue: "This Argentine driver won his first world championship at age 40 and collected five titles with four different constructors before retiring in 1958.",
      answer: "Juan Manuel Fangio",
      wrong: ["Alberto Ascari", "Stirling Moss", "Jack Brabham"],
      explanation: "Juan Manuel Fangio won world titles driving for Alfa Romeo, Maserati, Mercedes-Benz and Ferrari.",
      sources: [wiki("Juan_Manuel_Fangio")],
    },
    teammates: {
      athletes: ["Ken Stabler", "Fred Biletnikoff"],
      answer: "Oakland Raiders",
      wrong: ["Houston Oilers", "New Orleans Saints", "San Diego Chargers"],
      explanation: "Stabler and Biletnikoff won Super Bowl XI together with the Oakland Raiders. Stabler later played for the Oilers and Saints.",
      sources: [wiki("Super_Bowl_XI")],
    },
    replay: {
      clue: "On his first ball in Ashes cricket, in 1993, a young Australian leg-spinner sends down a delivery that drifts and turns sharply to bowl Mike Gatting.",
      answer: "Shane Warne",
      wrong: ["Muttiah Muralitharan", "Glenn McGrath", "Stuart MacGill"],
      explanation: "Shane Warne's delivery at Old Trafford became known as the 'Ball of the Century'.",
      sources: [wiki("Shane_Warne"), wiki("Gatting_ball")],
    },
    timeline: {
      events: [
        ["Tennis enters the Open Era", 1968],
        ["The first Davis Cup is contested", 1900],
        ["Snowboarding debuts at the Winter Olympics", 1998],
        ["The first FIBA Basketball World Cup is held", 1950],
      ],
      sources: [wiki("Open_Era"), wiki("1900_International_Lawn_Tennis_Challenge"), wiki("Snowboarding_at_the_1998_Winter_Olympics"), wiki("1950_FIBA_World_Championship")],
    },
    overtime: {
      prompt: "Which team became the first based outside the United States to win the World Series?",
      answer: "Toronto Blue Jays",
      wrong: ["Montreal Expos", "Seattle Mariners", "Milwaukee Brewers"],
      explanation: "The Toronto Blue Jays beat the Atlanta Braves in 1992 and repeated as champions in 1993.",
      sources: [wiki("1992_World_Series")],
    },
  }),

  puzzle(128, {
    scout: {
      clue: "Nicknamed the 'Brown Bomber', this heavyweight held the world title for nearly 12 years and made 25 successful defenses before retiring in 1949.",
      answer: "Joe Louis",
      wrong: ["Jack Dempsey", "Ezzard Charles", "Jersey Joe Walcott"],
      explanation: "Joe Louis won the heavyweight championship from James J. Braddock in 1937.",
      sources: [wiki("Joe_Louis")],
    },
    teammates: {
      athletes: ["Anthony Davis", "Jrue Holiday"],
      answer: "New Orleans Pelicans",
      wrong: ["Milwaukee Bucks", "Boston Celtics", "Philadelphia 76ers"],
      explanation: "Davis and Holiday played together for the New Orleans Pelicans from 2013 to 2019. Holiday came from Philadelphia and later won titles with Milwaukee and Boston.",
      sources: [wiki("New_Orleans_Pelicans")],
    },
    replay: {
      clue: "In the freezing final seconds of the 1967 NFL Championship Game, a Green Bay quarterback follows his own blockers into the end zone to beat Dallas in the 'Ice Bowl'.",
      answer: "Bart Starr",
      wrong: ["Don Meredith", "Paul Hornung", "Jim Taylor"],
      explanation: "Bart Starr's quarterback sneak gave Green Bay a 21–17 win and a place in Super Bowl II.",
      sources: [wiki("Ice_Bowl")],
    },
    timeline: {
      events: [
        ["The first European Cup final is played", 1956],
        ["FIFA is founded in Paris", 1904],
        ["Denmark wins the European Championship after entering as a late replacement", 1992],
        ["Greece pulls off a surprise win at the European Championship", 2004],
      ],
      sources: [wiki("1956_European_Cup_final"), wiki("FIFA"), wiki("UEFA_Euro_1992"), wiki("UEFA_Euro_2004")],
    },
    overtime: {
      prompt: "Which Finnish winger scored 76 goals in 1992–93, setting the NHL record for goals by a rookie?",
      answer: "Teemu Selänne",
      wrong: ["Jari Kurri", "Pavel Bure", "Mike Bossy"],
      explanation: "Teemu Selänne scored 76 goals and 132 points for the Winnipeg Jets in his rookie season.",
      sources: [wiki("Teemu_Selänne")],
    },
  }),

  puzzle(129, {
    scout: {
      clue: "At 15, this American distance swimmer won her first Olympic gold medal in London, beginning a long reign in the 400-, 800- and 1,500-meter freestyle.",
      answer: "Katie Ledecky",
      wrong: ["Janet Evans", "Missy Franklin", "Rebecca Adlington"],
      explanation: "Katie Ledecky took her first Olympic title in the 800-meter freestyle at the 2012 London Games.",
      sources: [wiki("Katie_Ledecky")],
    },
    teammates: {
      athletes: ["Mike Modano", "Sergei Zubov"],
      answer: "Dallas Stars",
      wrong: ["Detroit Red Wings", "New York Rangers", "Pittsburgh Penguins"],
      explanation: "Modano and Zubov won the 1999 Stanley Cup together with the Dallas Stars. Modano finished his career in Detroit, while Zubov had played for the Rangers and Penguins.",
      sources: [wiki("1998–99_Dallas_Stars_season")],
    },
    replay: {
      clue: "At the 2008 Beijing Olympics, an American swimmer touches the wall one hundredth of a second ahead of Serbia's Milorad Čavić to win the 100-meter butterfly.",
      answer: "Michael Phelps",
      wrong: ["Ian Crocker", "Ryan Lochte", "Mark Spitz"],
      explanation: "Michael Phelps won his seventh gold medal of those Games in the closest of races.",
      sources: [wiki("Swimming_at_the_2008_Summer_Olympics_–_Men's_100_metre_butterfly")],
    },
    timeline: {
      events: [
        ["The first Tour de France leader wears a yellow jersey", 1919],
        ["The first Vuelta a España is held", 1935],
        ["The first Dakar Rally starts", 1979],
        ["The modern Tour de France Femmes is launched", 2022],
      ],
      sources: [wiki("Yellow_jersey"), wiki("1935_Vuelta_a_España"), wiki("1979_Paris–Dakar_Rally"), wiki("2022_Tour_de_France_Femmes")],
    },
    overtime: {
      prompt: "Which school won eight NCAA women's basketball championships under coach Pat Summitt?",
      answer: "Tennessee",
      wrong: ["Stanford", "USC", "Old Dominion"],
      explanation: "Tennessee won all eight of its titles through 2025 under Pat Summitt, the last in 2008.",
      sources: [wiki("Tennessee_Lady_Volunteers_basketball")],
    },
  }),

  puzzle(130, {
    scout: {
      clue: "Selected in the 13th round of the 1999 draft, this Dominican-born slugger hit at least 30 home runs in each of his first 10 major league seasons and won three National League MVP awards.",
      answer: "Albert Pujols",
      wrong: ["Miguel Cabrera", "Prince Fielder", "Ryan Howard"],
      explanation: "Albert Pujols won NL MVP awards in 2005, 2008 and 2009 with the St. Louis Cardinals.",
      sources: [wiki("Albert_Pujols")],
    },
    teammates: {
      athletes: ["Diego Maradona", "Careca"],
      answer: "Napoli",
      wrong: ["Barcelona", "Sevilla", "Boca Juniors"],
      explanation: "Maradona and Careca won Serie A titles together with Napoli in 1990. Maradona also played for Barcelona, Sevilla and Boca Juniors.",
      sources: [wiki("SSC_Napoli")],
    },
    replay: {
      clue: "In April 2008, at Twin Ring Motegi in Japan, a driver becomes the first woman to win an IndyCar Series race.",
      answer: "Danica Patrick",
      wrong: ["Janet Guthrie", "Lyn St. James", "Sarah Fisher"],
      explanation: "Danica Patrick took the lead during a late restart and held off Helio Castroneves to win the Indy Japan 300.",
      sources: [wiki("Danica_Patrick"), wiki("2008_Indy_Japan_300")],
    },
    timeline: {
      events: [
        ["Janet Guthrie becomes the first woman to race in the Indianapolis 500", 1977],
        ["The first Monte Carlo Rally is held", 1911],
        ["The first Ultimate Fighting Championship event is held", 1993],
        ["Women's boxing debuts at the Olympics", 2012],
      ],
      sources: [wiki("Janet_Guthrie"), wiki("1911_Monte_Carlo_Rally"), wiki("UFC_1"), wiki("Boxing_at_the_2012_Summer_Olympics_–_Women")],
    },
    overtime: {
      prompt: "Which British driver finished as Formula One runner-up four times without ever winning the world championship?",
      answer: "Stirling Moss",
      wrong: ["Graham Hill", "Jim Clark", "Tony Brooks"],
      explanation: "Stirling Moss was runner-up in 1955, 1956, 1957 and 1958, and is often called the greatest driver never to win the title.",
      sources: [wiki("Stirling_Moss")],
    },
  }),
];
