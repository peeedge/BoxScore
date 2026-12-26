import { puzzle, wiki } from "./builders";

export const PUZZLES_081_090 = [
  puzzle(81, {
    scout: {
      clue: "Nicknamed the 'Say Hey Kid', this center fielder came to the Giants from the Birmingham Black Barons and won 12 consecutive Gold Gloves after the award was introduced in 1957.",
      answer: "Willie Mays",
      wrong: ["Mickey Mantle", "Duke Snider", "Ernie Banks"],
      explanation: "Willie Mays hit 660 home runs for the Giants and the Mets and was elected to the Hall of Fame in 1979.",
      sources: [wiki("Willie_Mays")],
    },
    teammates: {
      athletes: ["Paul Konerko", "Mark Buehrle"],
      answer: "Chicago White Sox",
      wrong: ["Cleveland Indians", "Minnesota Twins", "Kansas City Royals"],
      explanation: "Konerko and Buehrle won the 2005 World Series together with the Chicago White Sox, ending the franchise's 88-year title drought.",
      sources: [wiki("2005_World_Series"), wiki("Paul_Konerko"), wiki("Mark_Buehrle")],
    },
    replay: {
      clue: "With 34 seconds left in the deciding game of the 1972 Summit Series in Moscow, a Canadian forward jams in a rebound to beat the Soviet Union.",
      answer: "Paul Henderson",
      wrong: ["Phil Esposito", "Yvan Cournoyer", "Ken Dryden"],
      explanation: "Paul Henderson's goal gave Canada a 6–5 win and a 4–3–1 series victory.",
      sources: [wiki("Paul_Henderson"), wiki("Summit_Series")],
    },
    timeline: {
      events: [
        ["The 'Hitless Wonders' White Sox win the World Series", 1906],
        ["Babe Ruth is sold by Boston to the New York Yankees", 1920],
        ["MLB holds its first amateur draft", 1965],
        ["Oriole Park at Camden Yards opens", 1992],
      ],
      sources: [wiki("1906_World_Series"), wiki("Babe_Ruth"), wiki("1965_Major_League_Baseball_draft"), wiki("Oriole_Park_at_Camden_Yards")],
    },
    overtime: {
      prompt: "Which country had won the most Africa Cup of Nations titles as of the end of 2025?",
      answer: "Egypt",
      wrong: ["Cameroon", "Ghana", "Nigeria"],
      explanation: "Egypt had won seven Africa Cup of Nations titles, including three in a row from 2006 to 2010.",
      sources: [wiki("Egypt_national_football_team"), wiki("Africa_Cup_of_Nations")],
    },
  }),

  puzzle(82, {
    scout: {
      clue: "A powerful player who turned professional at 14, she won five Wimbledon singles titles and campaigned successfully for equal prize money at the All England Club.",
      answer: "Venus Williams",
      wrong: ["Lindsay Davenport", "Maria Sharapova", "Justine Henin"],
      explanation: "Venus Williams won Wimbledon in 2000, 2001, 2005, 2007 and 2008. Wimbledon began paying men and women equally in 2007.",
      sources: [wiki("Venus_Williams")],
    },
    teammates: {
      athletes: ["Michael Young", "Ian Kinsler"],
      answer: "Texas Rangers",
      wrong: ["Houston Astros", "Oakland Athletics", "Seattle Mariners"],
      explanation: "Young and Kinsler were the middle infielders of the Texas Rangers teams that won consecutive American League pennants in 2010 and 2011.",
      sources: [wiki("Texas_Rangers_(baseball)"), wiki("Michael_Young_(baseball)"), wiki("Ian_Kinsler")],
    },
    replay: {
      clue: "With five seconds left in the deciding game of the 1965 Eastern Division finals, a Boston forward leaps to intercept an inbounds pass, prompting the radio call that bears his name.",
      answer: "John Havlicek",
      wrong: ["Bill Russell", "Sam Jones", "K. C. Jones"],
      explanation: "John Havlicek's steal preserved a 110–109 win over Philadelphia, and Johnny Most shouted, 'Havlicek stole the ball!'",
      sources: [wiki("John_Havlicek")],
    },
    timeline: {
      events: [
        ["The Harlem Globetrotters are founded in Chicago", 1926],
        ["The ABA introduces the slam dunk contest", 1976],
        ["The Malice at the Palace brawl erupts in Detroit", 2004],
        ["The NBA holds its first in-season tournament final", 2023],
      ],
      sources: [wiki("Harlem_Globetrotters"), wiki("1976_ABA_All-Star_Game"), wiki("Malice_at_the_Palace"), wiki("2023_NBA_In-Season_Tournament_championship_game")],
    },
    overtime: {
      prompt: "Which club became the first to win three consecutive English league titles, from 1923–24 to 1925–26?",
      answer: "Huddersfield Town",
      wrong: ["Arsenal", "Sunderland", "Newcastle United"],
      explanation: "Huddersfield Town began the run under Herbert Chapman, who left for Arsenal in 1925.",
      sources: [wiki("Huddersfield_Town_A.F.C.")],
    },
  }),

  puzzle(83, {
    scout: {
      clue: "A high school star from Akron, Ohio, this forward went straight to the NBA as the first overall pick in 2003 and became the first player named Finals MVP with three different teams.",
      answer: "LeBron James",
      wrong: ["Kevin Durant", "Dwyane Wade", "Carmelo Anthony"],
      explanation: "LeBron James won Finals MVP awards with Miami, Cleveland and Los Angeles.",
      sources: [wiki("LeBron_James")],
    },
    teammates: {
      athletes: ["Tony Gwynn", "Trevor Hoffman"],
      answer: "San Diego Padres",
      wrong: ["San Francisco Giants", "Los Angeles Dodgers", "Arizona Diamondbacks"],
      explanation: "Gwynn and Hoffman led the San Diego Padres to the 1998 National League pennant. Gwynn spent his entire career in San Diego.",
      sources: [wiki("1998_San_Diego_Padres_season"), wiki("Tony_Gwynn"), wiki("Trevor_Hoffman")],
    },
    replay: {
      clue: "A wild card ranked 125th in the world, a Croatian saves two match points in the semifinals and then beats Pat Rafter in a five-set final to win Wimbledon in 2001.",
      answer: "Goran Ivanišević",
      wrong: ["Tim Henman", "Andre Agassi", "Marat Safin"],
      explanation: "Goran Ivanišević became the first Wimbledon men's singles champion to enter the tournament as a wild card.",
      sources: [wiki("Goran_Ivanišević"), wiki("2001_Wimbledon_Championships_–_Men's_singles")],
    },
    timeline: {
      events: [
        ["Suzanne Lenglen turns professional", 1926],
        ["Wimbledon switches to yellow tennis balls", 1986],
        ["The French Open introduces a final-set tiebreak", 2022],
        ["Isner and Mahut play a five-set Wimbledon match lasting over 11 hours", 2010],
      ],
      sources: [wiki("Suzanne_Lenglen"), wiki("Tennis_ball"), wiki("2022_French_Open"), wiki("Isner–Mahut_match_at_the_2010_Wimbledon_Championships")],
    },
    overtime: {
      prompt: "Which city hosted the 1952 Summer Olympics, where Emil Zátopek won three distance-running gold medals?",
      answer: "Helsinki",
      wrong: ["Melbourne", "Stockholm", "Rome"],
      explanation: "Helsinki had originally been selected to host the canceled 1940 Games and finally welcomed athletes in 1952.",
      sources: [wiki("1952_Summer_Olympics")],
    },
  }),

  puzzle(84, {
    scout: {
      clue: "A Tennessee quarterback known for calling 'Omaha' at the line of scrimmage, he threw a then-record 55 touchdown passes in 2013 and became the first starting quarterback to win Super Bowls with two franchises.",
      answer: "Peyton Manning",
      wrong: ["Eli Manning", "Drew Brees", "Ben Roethlisberger"],
      explanation: "Peyton Manning won Super Bowl XLI with Indianapolis and Super Bowl 50 with Denver.",
      sources: [wiki("Peyton_Manning")],
    },
    teammates: {
      athletes: ["Jeff Conine", "Luis Castillo"],
      answer: "Florida Marlins",
      wrong: ["Atlanta Braves", "Cincinnati Reds", "Montreal Expos"],
      explanation: "Conine and Castillo won two World Series with the Florida Marlins, in 1997 and 2003. Both also played for the Mets.",
      sources: [wiki("Jeff_Conine"), wiki("Luis_Castillo_(second_baseman)")],
    },
    replay: {
      clue: "Trailing 0–3 to North Korea at the 1966 World Cup quarterfinal in Liverpool, Portugal's star forward scores twice before halftime and finishes with four goals in a 5–3 comeback.",
      answer: "Eusébio",
      wrong: ["Mário Coluna", "José Torres", "António Simões"],
      explanation: "Eusébio finished the 1966 tournament as its leading scorer with nine goals.",
      sources: [wiki("Eusébio"), wiki("1966_FIFA_World_Cup")],
    },
    timeline: {
      events: [
        ["The English Football Association bans women's teams from its grounds", 1921],
        ["The Jules Rimet Trophy is stolen in London and found by a dog", 1966],
        ["The back-pass rule takes effect", 1992],
        ["Goal-line technology is used at a men's World Cup for the first time", 2014],
      ],
      sources: [wiki("Dick,_Kerr_Ladies_F.C."), wiki("FIFA_World_Cup_Trophy"), wiki("Back-pass_rule"), wiki("Goal-line_technology")],
    },
    overtime: {
      prompt: "Which franchise won each of the first four WNBA championships, from 1997 to 2000?",
      answer: "Houston Comets",
      wrong: ["Los Angeles Sparks", "New York Liberty", "Sacramento Monarchs"],
      explanation: "The Houston Comets, led by Cynthia Cooper and Sheryl Swoopes, swept through the league's early years before folding in 2008.",
      sources: [wiki("Houston_Comets")],
    },
  }),

  puzzle(85, {
    scout: {
      clue: "Known as the 'Blond Arrow', this Argentine-born forward played for three national teams and scored in each of Real Madrid's first five European Cup finals, all of them victories.",
      answer: "Alfredo Di Stéfano",
      wrong: ["Ferenc Puskás", "Francisco Gento", "Raymond Kopa"],
      explanation: "Alfredo Di Stéfano represented Argentina, Colombia and Spain and won the Ballon d'Or in 1957 and 1959.",
      sources: [wiki("Alfredo_Di_Stéfano")],
    },
    teammates: {
      athletes: ["Blake Griffin", "DeAndre Jordan"],
      answer: "Los Angeles Clippers",
      wrong: ["Portland Trail Blazers", "Sacramento Kings", "Utah Jazz"],
      explanation: "Griffin and Jordan formed the frontcourt of the 'Lob City' Los Angeles Clippers in the early 2010s.",
      sources: [wiki("Los_Angeles_Clippers"), wiki("Blake_Griffin"), wiki("DeAndre_Jordan")],
    },
    replay: {
      clue: "In Game 1 of the 2010 National League Division Series against Cincinnati, a Philadelphia ace throws only the second no-hitter in postseason history.",
      answer: "Roy Halladay",
      wrong: ["Cole Hamels", "Cliff Lee", "Roy Oswalt"],
      explanation: "Roy Halladay struck out eight Reds in a 4–0 win, months after throwing a perfect game in the regular season.",
      sources: [wiki("Roy_Halladay"), wiki("2010_National_League_Division_Series")],
    },
    timeline: {
      events: [
        ["The first MLB night game is played in Cincinnati", 1935],
        ["Curt Flood challenges baseball's reserve clause in court", 1970],
        ["Mark McGwire and Sammy Sosa chase the home run record", 1998],
        ["MLB recognizes Negro leagues as major leagues", 2020],
      ],
      sources: [wiki("Crosley_Field"), wiki("Curt_Flood"), wiki("1998_Major_League_Baseball_home_run_record_chase"), wiki("Negro_league_baseball")],
    },
    overtime: {
      prompt: "Which school went 32–0 to win the 1976 NCAA men's basketball title, the last undefeated champion in Division I?",
      answer: "Indiana",
      wrong: ["Michigan", "UCLA", "Kentucky"],
      explanation: "Bob Knight's Indiana Hoosiers beat Michigan 86–68 in the 1976 final.",
      sources: [wiki("1975–76_Indiana_Hoosiers_men's_basketball_team")],
    },
  }),

  puzzle(86, {
    scout: {
      clue: "A Northern Irish golfer who won the U.S. Open by eight strokes at 22, he completed the career Grand Slam by winning the 2025 Masters in a playoff.",
      answer: "Rory McIlroy",
      wrong: ["Justin Rose", "Padraig Harrington", "Graeme McDowell"],
      explanation: "Rory McIlroy beat Justin Rose in the 2025 Masters playoff to become the first European man to complete the career Grand Slam.",
      sources: [wiki("Rory_McIlroy"), wiki("2025_Masters_Tournament")],
    },
    teammates: {
      athletes: ["Karl-Anthony Towns", "Andrew Wiggins"],
      answer: "Minnesota Timberwolves",
      wrong: ["Milwaukee Bucks", "Chicago Bulls", "Denver Nuggets"],
      explanation: "Towns and Wiggins, consecutive first overall picks, played together for the Minnesota Timberwolves from 2015 until Wiggins was traded to Golden State in 2020.",
      sources: [wiki("Karl-Anthony_Towns"), wiki("Andrew_Wiggins")],
    },
    replay: {
      clue: "At the 1955 U.S. Open, an obscure municipal-course professional birdies the 18th hole to tie Ben Hogan, then beats him by three strokes in an 18-hole playoff.",
      answer: "Jack Fleck",
      wrong: ["Sam Snead", "Julius Boros", "Cary Middlecoff"],
      explanation: "Jack Fleck's victory at the Olympic Club in San Francisco remains one of the biggest upsets in golf history.",
      sources: [wiki("Jack_Fleck"), wiki("1955_U.S._Open_(golf)")],
    },
    timeline: {
      events: [
        ["Young Tom Morris wins the Open Championship at 17", 1868],
        ["Ben Hogan is seriously injured in a car crash", 1949],
        ["Europe wins the 'Miracle at Medinah' Ryder Cup", 2012],
        ["The European Tour is renamed the DP World Tour", 2022],
      ],
      sources: [wiki("Young_Tom_Morris"), wiki("Ben_Hogan"), wiki("2012_Ryder_Cup"), wiki("European_Tour")],
    },
    overtime: {
      prompt: "Who won the inaugural Masters Tournament in 1934, then known as the Augusta National Invitation Tournament?",
      answer: "Horton Smith",
      wrong: ["Gene Sarazen", "Craig Wood", "Byron Nelson"],
      explanation: "Horton Smith won by one stroke over Craig Wood and returned to win the Masters again in 1936.",
      sources: [wiki("Horton_Smith"), wiki("1934_Masters_Tournament")],
    },
  }),

  puzzle(87, {
    scout: {
      clue: "A German driver who made his Formula One debut with Jordan in 1991, he won two titles with Benetton before ending Ferrari's long wait for a drivers' championship in 2000.",
      answer: "Michael Schumacher",
      wrong: ["Mika Häkkinen", "Nico Rosberg", "Fernando Alonso"],
      explanation: "Michael Schumacher won seven world championships, a total Lewis Hamilton later equaled.",
      sources: [wiki("Michael_Schumacher")],
    },
    teammates: {
      athletes: ["Muggsy Bogues", "Dell Curry"],
      answer: "Charlotte Hornets",
      wrong: ["Atlanta Hawks", "Indiana Pacers", "Detroit Pistons"],
      explanation: "Bogues and Curry played together for the Charlotte Hornets from 1988 to 1997, with the 5-foot-3 Bogues setting up Curry's three-pointers.",
      sources: [wiki("Charlotte_Hornets"), wiki("Muggsy_Bogues"), wiki("Dell_Curry")],
    },
    replay: {
      clue: "At the 1988 Calgary Winter Olympics, a British ski jumper wearing thick glasses finishes last in both events and becomes one of the most popular competitors of the Games.",
      answer: "Eddie Edwards",
      wrong: ["Matti Nykänen", "Jens Weißflog", "Primož Ulaga"],
      explanation: "Eddie Edwards, nicknamed 'Eddie the Eagle', was the first competitor to represent Great Britain in Olympic ski jumping.",
      sources: [wiki("Eddie_the_Eagle")],
    },
    timeline: {
      events: [
        ["Louis Meyer starts the Indianapolis 500 milk-drinking tradition", 1936],
        ["Ford sweeps the top three places at Le Mans", 1966],
        ["Lella Lombardi scores Formula One's only points by a woman", 1975],
        ["The FIA makes the halo mandatory in Formula One", 2018],
      ],
      sources: [wiki("Indianapolis_500_traditions"), wiki("1966_24_Hours_of_Le_Mans"), wiki("Lella_Lombardi"), wiki("Halo_(safety_device)")],
    },
    overtime: {
      prompt: "Which player won NBA MVP, Defensive Player of the Year and Finals MVP in the same season, 1993–94?",
      answer: "Hakeem Olajuwon",
      wrong: ["Michael Jordan", "David Robinson", "Patrick Ewing"],
      explanation: "Hakeem Olajuwon swept the three awards as Houston won its first NBA championship.",
      sources: [wiki("Hakeem_Olajuwon"), wiki("1993–94_Houston_Rockets_season")],
    },
  }),

  puzzle(88, {
    scout: {
      clue: "A center from USC who spent her entire WNBA career with the Los Angeles Sparks, she won three league MVP awards and four Olympic gold medals.",
      answer: "Lisa Leslie",
      wrong: ["Sheryl Swoopes", "Tina Thompson", "Cheryl Miller"],
      explanation: "Lisa Leslie led the Sparks to championships in 2001 and 2002 and made the first dunk in WNBA history in 2002.",
      sources: [wiki("Lisa_Leslie")],
    },
    teammates: {
      athletes: ["Gary Payton", "Shawn Kemp"],
      answer: "Seattle SuperSonics",
      wrong: ["Phoenix Suns", "Houston Rockets", "Sacramento Kings"],
      explanation: "Payton and Kemp took the Seattle SuperSonics to the 1996 NBA Finals, where they lost to the Chicago Bulls.",
      sources: [wiki("1996_NBA_Finals"), wiki("Gary_Payton"), wiki("Shawn_Kemp")],
    },
    replay: {
      clue: "After falling in the 1996 Olympic 1,500-meter final and finishing second in 2000, a Moroccan runner finally wins Olympic gold in Athens in 2004, then adds the 5,000-meter title.",
      answer: "Hicham El Guerrouj",
      wrong: ["Noureddine Morceli", "Bernard Lagat", "Kenenisa Bekele"],
      explanation: "Hicham El Guerrouj became the first man to win the 1,500 and 5,000 meters at the same Olympics.",
      sources: [wiki("Hicham_El_Guerrouj")],
    },
    timeline: {
      events: [
        ["Bobbi Gibb becomes the first woman to run the Boston Marathon", 1966],
        ["The first New York City Marathon is held entirely in Central Park", 1970],
        ["Paula Radcliffe sets a marathon world record in London", 2003],
        ["Mary Keitany wins the London Marathon in a women-only race record", 2017],
      ],
      sources: [wiki("Bobbi_Gibb"), wiki("1970_New_York_City_Marathon"), wiki("Paula_Radcliffe"), wiki("Mary_Keitany")],
    },
    overtime: {
      prompt: "Which defender won the Ballon d'Or in 2006 after captaining Italy to the World Cup?",
      answer: "Fabio Cannavaro",
      wrong: ["Paolo Maldini", "Alessandro Nesta", "Gianluigi Buffon"],
      explanation: "Fabio Cannavaro was the third defender to win the Ballon d'Or, after Franz Beckenbauer and Matthias Sammer.",
      sources: [wiki("Fabio_Cannavaro"), wiki("2006_Ballon_d'Or")],
    },
  }),

  puzzle(89, {
    scout: {
      clue: "Drafted out of a New Jersey high school in 2009, this center fielder won three American League MVP awards by 2019, all with the Angels.",
      answer: "Mike Trout",
      wrong: ["Bryce Harper", "Mookie Betts", "Christian Yelich"],
      explanation: "Mike Trout was the American League MVP in 2014, 2016 and 2019.",
      sources: [wiki("Mike_Trout")],
    },
    teammates: {
      athletes: ["Steve McNair", "Eddie George"],
      answer: "Tennessee Titans",
      wrong: ["Jacksonville Jaguars", "Indianapolis Colts", "Pittsburgh Steelers"],
      explanation: "McNair and George led the Tennessee Titans to Super Bowl XXXIV, where they lost 23–16 to the St. Louis Rams.",
      sources: [wiki("Super_Bowl_XXXIV"), wiki("Steve_McNair"), wiki("Eddie_George")],
    },
    replay: {
      clue: "Coated in grease and wearing a two-piece swimsuit, a 20-year-old American enters the water at Cap Gris-Nez in August 1926 and reaches the English coast 14 and a half hours later.",
      answer: "Gertrude Ederle",
      wrong: ["Florence Chadwick", "Esther Williams", "Eleanor Holm"],
      explanation: "Gertrude Ederle became the first woman to swim the English Channel, beating the previous men's record.",
      sources: [wiki("Gertrude_Ederle")],
    },
    timeline: {
      events: [
        ["Diana Nyad completes a swim from Cuba to Florida", 2013],
        ["Butterfly is recognized as a separate swimming stroke", 1952],
        ["Vladimir Salnikov becomes the first to swim 1,500 meters under 15 minutes", 1980],
        ["FINA votes to ban full-body polyurethane swimsuits", 2009],
      ],
      sources: [wiki("Diana_Nyad"), wiki("Butterfly_stroke"), wiki("Vladimir_Salnikov"), wiki("History_of_competitive_swimwear")],
    },
    overtime: {
      prompt: "Which country became the least populous nation to qualify for a men's FIFA World Cup, in 2018?",
      answer: "Iceland",
      wrong: ["Trinidad and Tobago", "Jamaica", "Slovenia"],
      explanation: "Iceland, with a population of roughly 330,000, drew 1–1 with Argentina at the 2018 World Cup.",
      sources: [wiki("Iceland_national_football_team")],
    },
  }),

  puzzle(90, {
    scout: {
      clue: "This Australian freestyler became the youngest male individual world champion at 15 and won three gold medals at the 2000 Olympics in his home city.",
      answer: "Ian Thorpe",
      wrong: ["Grant Hackett", "Michael Klim", "Kieren Perkins"],
      explanation: "Ian Thorpe won three gold medals at the 2000 Sydney Olympics, more than any other athlete at those Games.",
      sources: [wiki("Ian_Thorpe")],
    },
    teammates: {
      athletes: ["Cam Newton", "Luke Kuechly"],
      answer: "Carolina Panthers",
      wrong: ["Atlanta Falcons", "New Orleans Saints", "Tampa Bay Buccaneers"],
      explanation: "Newton and Kuechly were stars of the Carolina Panthers team that went 15–1 in 2015 and reached Super Bowl 50.",
      sources: [wiki("2015_Carolina_Panthers_season")],
    },
    replay: {
      clue: "Seven years after the entire U.S. figure skating team died in a plane crash, an American skater in a green dress wins Olympic gold at Grenoble in 1968.",
      answer: "Peggy Fleming",
      wrong: ["Dorothy Hamill", "Carol Heiss", "Tenley Albright"],
      explanation: "Peggy Fleming won gold at the 1968 Winter Olympics, helping revive American figure skating after the 1961 crash.",
      sources: [wiki("Peggy_Fleming")],
    },
    timeline: {
      events: [
        ["Ulrich Salchow wins his first world figure skating title", 1901],
        ["Torvill and Dean skate to Boléro at Sarajevo", 1984],
        ["Tara Lipinski wins Olympic figure skating gold at 15", 1998],
        ["The ISU introduces a new figure skating judging system", 2004],
      ],
      sources: [wiki("Ulrich_Salchow"), wiki("Torvill_and_Dean"), wiki("Tara_Lipinski"), wiki("ISU_Judging_System")],
    },
    overtime: {
      prompt: "Which jockey is the only one to have ridden two Triple Crown winners?",
      answer: "Eddie Arcaro",
      wrong: ["Bill Shoemaker", "Ron Turcotte", "Victor Espinoza"],
      explanation: "Eddie Arcaro won the Triple Crown aboard Whirlaway in 1941 and Citation in 1948.",
      sources: [wiki("Eddie_Arcaro")],
    },
  }),
];
