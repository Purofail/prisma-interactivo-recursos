//Creado con Ardora - www.webardora.net
//bajo licencia Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
//para otros usos contacte con el autor
var timeAct=360; timeIni=360; timeBon=0;
var successes=0; successesMax=10; attempts=0; attemptsMax=2;
var score=0; scoreMax=10; scoreInc=1; scoreDec=0
var typeGame=0;
var tiTime=false;
var tiTimeType=0;
var tiButtonTime=true;
var textButtonTime="Comenzar";
var tiSuccesses=true;
var tiAttempts=false;
var tiScore=true;
var startTime;
var colorBack="#37C64D"; colorButton="#044EF9"; colorText="#000000"; colorSele="#00D9D9";
var goURLNext=false; goURLRepeat=false;tiAval=false;
var scoOk=0; scoWrong=0; scoOkDo=0; scoWrongDo=0; scoMessage=""; scoPtos=10;
var fMenssage="'Courier New', Courier, mono";
var fActi="'Times New Roman', Times, serif";
var fResp="'Times New Roman', Times, serif";
var fEnun="'Times New Roman', Times, serif";
var timeOnMessage=3; messageOk=""; messageTime=""; messageError=""; messageErrorG=""; messageAttempts=""; isShowMessage=false;
var urlOk=""; urlTime=""; urlError=""; urlAttempts="";
var goURLOk="_blank"; goURLTime="_blank"; goURLAttempts="_blank"; goURLError="_blank"; 
borderOk="#008000"; borderTime="#FF0000";borderError="#FF0000"; borderAttempts="#FF0000";
var wordsGame="dGVzdA=="; wordsStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function giveZindex(typeElement){var valueZindex=0; capas=document.getElementsByTagName(typeElement);
for (i=0;i<capas.length;i++){if (parseInt($(capas[i]).css("z-index"),10)>valueZindex){valueZindex=parseInt($(capas[i]).css("z-index"),10);}}return valueZindex;}
var tags=["¿Cuál es el objeto geométrico fundamental que carece de dimensiones (sin largo, ancho ni alto)?","En la geometría plana o euclidiana, ¿cuánto suma siempre la medida de los tres ángulos internos de cualquier triángulo?","En un triángulo rectángulo con catetos de 6 cm y 8 cm, ¿cuánto mide su hipotenusa?","Según el Quinto Postulado de Euclides, por un punto exterior a una recta, ¿cuántas rectas paralelas a la dada se pueden trazar en el plano?","¿Cómo se denomina al segmento rectilíneo que une dos puntos de una circunferencia pasando exactamente por su centro?","¿Cómo se llama el punto de intersección donde se cruzan las tres medianas de un triángulo?","¿Qué tipo de cuadrilátero se caracteriza por tener únicamente un par de lados opuestos paralelos?","¿Cómo se llaman dos ángulos cuya suma de medidas equivale exactamente a 180°?","¿Cuánto mide cada uno de los tres ángulos internos de un triángulo equilátero?","¿Qué ángulo se forma en el punto de intersección de dos rectas perpendiculares?"];
var answers1=["MVB1bnRv","MFJlY3Rh","MFBsYW5v","MFNlZ21lbnRv"];
var answers2=["MTE4MMKw","MDkwwrA=","MDI3MMKw","MDM2MMKw"];
var answers3=["MTEwIGNt","MDEyIGNt","MDE0IGNt","MDEwMCBjbQ=="];
var answers4=["MVVuYSBzb2xhIHJlY3Rh","MEluZmluaXRhcyByZWN0YXM=","ME5pbmd1bmEgcmVjdGE=","MERvcyByZWN0YXM="];
var answers5=["MURpw6FtZXRybw==","MFJhZGlv","MEN1ZXJkYQ==","MFNlY2FudGU="];
var answers6=["MUJhcmljZW50cm8=","ME9ydG9jZW50cm8=","MEluY2VudHJv","MENpcmN1bmNlbnRybw=="];
var answers7=["MVRyYXBlY2lv","MFBhcmFsZWxvZ3JhbW8=","MFJvbWJv","MFRyYXBlem9pZGU="];
var answers8=["McOBbmd1bG9zIFN1cGxlbWVudGFyaW9z","MMOBbmd1bG9zIENvbXBsZW1lbnRhcmlvcw==","MMOBbmd1bG9zIEFkeWFjZW50ZXM=","MMOBbmd1bG9zIENvbmdydWVudGVz"];
var answers9=["MTYwwrA=","MDQ1wrA=","MDkwwrA=","MDEyMMKw"];
var answers10=["MTkwwrA=","MDQ1wrA=","MDE4MMKw","MDM2MMKw"];
var ans=[answers1,answers2,answers3,answers4,answers5,answers6,answers7,answers8,answers9,answers10];
var err=["El punto únicamente indica una posición en el espacio.","Recuerda el teorema de la suma de ángulos internos en un triángulo.","Aplica c = √(6² + 8²) = √(36 + 64) = √100 = 10 cm.","Es el axioma fundamental de las rectas paralelas en el plano euclidiano.","El diámetro es la cuerda de mayor longitud y equivale a 2 radios.","El baricentro representa el centro de gravedad del triángulo.","El trapecio tiene exactamente un par de lados paralelos (bases).","Los suplementarios suman 180°, mientras que los complementarios suman 90°.","Divide los 180° totales entre los 3 ángulos iguales.","Las rectas perpendiculares forman cuatro ángulos rectos de 90°."];
var ima=["","","","","","","","","",""];
var mp4=["","","","","","","","","",""];
var ogv=["","","","","","","","","",""];
var alt=["","","","","","","","","",""];
var info=["","","","","","","","","",""];
var indexTag=0; actualAnswers=[]; dirMedia="test_resources/media/";
var tiRandOrder=true;
var iT=0;var r_order=[];
