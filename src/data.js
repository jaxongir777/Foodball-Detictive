// Format: ism | daraja (1 oson, 2 o'rtacha, 3 qiyin) | davlat | pozitsiya | tug'ilgan yil | klublar (vergul bilan, karyera tartibida)
// Eslatma: so'nggi klub o'zgarishlari eskirgan bo'lishi mumkin — kerak bo'lsa tahrirlang.
const RAW = `
Lionel Messi|1|Argentina|FW|1987|Barcelona,Paris Saint-Germain,Inter Miami
Cristiano Ronaldo|1|Portugal|FW|1985|Sporting CP,Manchester United,Real Madrid,Juventus,Manchester United,Al Nassr
Neymar Jr|1|Brazil|FW|1992|Santos,Barcelona,Paris Saint-Germain,Al Hilal,Santos
Karim Benzema|1|France|FW|1987|Lyon,Real Madrid,Al Ittihad
Robert Lewandowski|1|Poland|FW|1988|Borussia Dortmund,Bayern Munich,Barcelona
Son Heung-min|1|South Korea|FW|1992|Hamburger SV,Bayer Leverkusen,Tottenham,LAFC
Eden Hazard|1|Belgium|FW|1991|Lille,Chelsea,Real Madrid
Luka Modric|1|Croatia|MF|1985|Dinamo Zagreb,Tottenham,Real Madrid,AC Milan
Luis Suarez|1|Uruguay|FW|1987|Groningen,Ajax,Liverpool,Barcelona,Atletico Madrid,Gremio,Inter Miami
Kylian Mbappe|1|France|FW|1998|Monaco,Paris Saint-Germain,Real Madrid
Erling Haaland|1|Norway|FW|2000|Molde,Red Bull Salzburg,Borussia Dortmund,Manchester City
Mohamed Salah|1|Egypt|FW|1992|Basel,Chelsea,Fiorentina,Roma,Liverpool
Kevin De Bruyne|1|Belgium|MF|1991|Genk,Chelsea,Werder Bremen,Wolfsburg,Manchester City,Napoli
Harry Kane|1|England|FW|1993|Tottenham,Bayern Munich
Ilkay Gundogan|2|Germany|MF|1990|Nurnberg,Borussia Dortmund,Manchester City,Barcelona,Manchester City,Galatasaray
Thomas Muller|2|Germany|FW|1989|Bayern Munich,Vancouver Whitecaps
Inigo Martinez|2|Spain|DF|1991|Real Sociedad,Athletic Club,Barcelona,Al Nassr
Joao Felix|2|Portugal|FW|1999|Benfica,Atletico Madrid,Chelsea,Barcelona,Chelsea,Al Nassr
Eldor Shomurodov|2|Uzbekistan|FW|1995|Bunyodkor,Rostov,Genoa,Roma,Istanbul Basaksehir
Angel Di Maria|2|Argentina|FW|1988|Rosario Central,Benfica,Real Madrid,Manchester United,Paris Saint-Germain,Juventus,Benfica
Toni Kroos|2|Germany|MF|1990|Bayern Munich,Bayer Leverkusen,Real Madrid
Antoine Griezmann|2|France|FW|1991|Real Sociedad,Atletico Madrid,Barcelona,Atletico Madrid,Orlando City
Paulo Dybala|2|Argentina|FW|1993|Palermo,Juventus,Roma
Romelu Lukaku|2|Belgium|FW|1993|Anderlecht,Chelsea,West Bromwich,Everton,Manchester United,Inter,Roma,Napoli
Sergio Ramos|2|Spain|DF|1986|Sevilla,Real Madrid,Paris Saint-Germain,Sevilla,Monterrey
Gareth Bale|2|Wales|FW|1989|Southampton,Tottenham,Real Madrid,Tottenham,Los Angeles FC
Zlatan Ibrahimovic|2|Sweden|FW|1981|Malmo,Ajax,Juventus,Inter,Barcelona,AC Milan,Paris Saint-Germain,Manchester United,LA Galaxy,AC Milan
Roberto Firmino|2|Brazil|FW|1991|Hoffenheim,Liverpool,Al Ahli
Riyad Mahrez|2|Algeria|FW|1991|Leicester,Manchester City,Al Ahli
N'Golo Kante|2|France|MF|1991|Caen,Leicester,Chelsea,Al Ittihad
Abbosbek Fayzullaev|3|Uzbekistan|MF|2003|Pakhtakor,Istanbul Basaksehir
Lorenzo Insigne|3|Italy|FW|1991|Napoli,Toronto FC
Raphael Varane|3|France|DF|1993|Lens,Real Madrid,Manchester United,Como
Marco Reus|3|Germany|FW|1989|Borussia Monchengladbach,Borussia Dortmund,LA Galaxy
Edinson Cavani|3|Uruguay|FW|1987|Danubio,Palermo,Napoli,Paris Saint-Germain,Manchester United,Valencia,Boca Juniors
Hakim Ziyech|3|Morocco|MF|1993|Heerenveen,Twente,Ajax,Chelsea,Galatasaray
Carlos Tevez|3|Argentina|FW|1984|Boca Juniors,Corinthians,West Ham,Manchester United,Manchester City,Juventus,Boca Juniors
Yaya Toure|3|Ivory Coast|MF|1983|Barcelona,Monaco,Olympiacos,Manchester City
Dries Mertens|3|Belgium|FW|1987|Utrecht,PSV,Napoli,Galatasaray
Mario Mandzukic|3|Croatia|FW|1986|Dinamo Zagreb,Wolfsburg,Bayern Munich,Atletico Madrid,Juventus,AC Milan
Alexis Sanchez|3|Chile|FW|1988|Udinese,Barcelona,Arsenal,Manchester United,Inter,Marseille,Sevilla
Hirving Lozano|3|Mexico|FW|1995|Pachuca,PSV,Napoli,San Diego FC
Victor Osimhen|3|Nigeria|FW|1998|Wolfsburg,Charleroi,Lille,Napoli,Galatasaray
Takumi Minamino|3|Japan|MF|1995|Red Bull Salzburg,Liverpool,Monaco,Botafogo
Mehdi Taremi|3|Iran|FW|1992|Porto,Inter,Olympiacos
`
export const PLAYERS = RAW.trim().split('\n').map((l) => {
  const [name, tier, nat, pos, born, clubs] = l.split('|')
  return { name, tier: +tier, nat, pos, born: +born, clubs: clubs.split(',') }
})
export const FLAGS = {
  Argentina: '🇦🇷', Portugal: '🇵🇹', Brazil: '🇧🇷', France: '🇫🇷', Poland: '🇵🇱', 'South Korea': '🇰🇷',
  Belgium: '🇧🇪', Croatia: '🇭🇷', Uruguay: '🇺🇾', Norway: '🇳🇴', Egypt: '🇪🇬', England: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
  Germany: '🇩🇪', Spain: '🇪🇸', Uzbekistan: '🇺🇿', Wales: '🏴󠁧󠁢󠁷󠁬󠁳󠁿', Sweden: '🇸🇪', Algeria: '🇩🇿',
  Italy: '🇮🇹', Morocco: '🇲🇦', 'Ivory Coast': '🇨🇮', Chile: '🇨🇱', Mexico: '🇲🇽', Nigeria: '🇳🇬',
  Japan: '🇯🇵', Iran: '🇮🇷',
}
export const POS = { FW: 'Hujumchi', MF: 'Yarim himoyachi', DF: 'Himoyachi' }
