//Creado con Ardora - www.webardora.net
//bajo licencia Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
//para otros usos contacte con el autor
var timeAct=360; timeIni=360; timeBon=0;
var successes=0; successesMax=10; attempts=0; attemptsMax=7;
var score=0; scoreMax=10; scoreInc=1; scoreDec=0
var typeGame=0;
var tiTime=false;
var tiTimeType=0;
var tiButtonTime=true;
var textButtonTime="Comenzar";
var tiSuccesses=true;
var tiAttempts=true;
var tiScore=true;
var startTime;var tiAudio=false;
var colorBack="#00DD6F"; colorButton="#0000A0"; colorText="#000000"; colorSele="#01B7EB";
var goURLNext=false; goURLRepeat=false;tiAval=false;
var scoOk=0; scoWrong=0; scoOkDo=0; scoWrongDo=0; scoMessage=""; scoPtos=10;
var fMenssage="Verdana, Geneva, sans-serif";
var fActi="Verdana, Geneva, sans-serif";
var fEnun="Tahoma, Geneva, sans-serif";
var timeOnMessage=5; messageOk="Felicidades, terminaste."; messageTime="Se te acabó el tiempo"; messageError="Te equivocaste"; messageErrorG="Te equivocaste"; messageAttempts="Se terminaron los intentos"; isShowMessage=false;
var urlOk=""; urlTime=""; urlError=""; urlAttempts="";
var goURLOk="_blank"; goURLTime="_blank"; goURLAttempts="_blank"; goURLError="_blank"; 
borderOk="#008000"; borderTime="#FF0000";borderError="#FF0000"; borderAttempts="#FF0000";
var wordsGame="bXVlcnRvcw=="; wordsStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function giveZindex(typeElement){var valueZindex=0; capas=document.getElementsByTagName(typeElement);
for (i=0;i<capas.length;i++){if (parseInt($(capas[i]).css("z-index"),10)>valueZindex){valueZindex=parseInt($(capas[i]).css("z-index"),10);}}return valueZindex;}

var col=0; row=0; writeDir=0;
var words=["UEFSQUxFTE9HUkFNTw==","UElUQUdPUkFT","Q0lSQ1VOQ0VOVFJP","U0VNRUpBTlpB","TUVESUFOQQ==","VEFOR0VOVEU=","RVNDQUxFTk8=","QVBPVEVNQQ==","SElQT1RFTlVTQQ==","Q1VFUkRB"];var defs=["Si sus diagonales son perpendiculares, ¿qué figura específica es?","Autor de Teorema que funciona solo en un tipo muy especial de triángulo. ¿Cuál?","Punto donde se cruzan las mediatrices. ¿Qué propiedad tiene respecto a los vértices?","Si dos triángulos tienen dos ángulos iguales, ¿qué criterio se cumple?","Une un vértice con el punto medio del lado opuesto. ¿Qué relación tiene con el baricentro?","Recta que toca a una circunferencia en un solo punto. ¿Qué ángulo forma con el radio en ese punto?","Triángulo sin lados iguales. ¿Puede tener un ángulo recto?","Distancia del centro al punto medio de un lado. ¿En qué polígonos regulares aparece?","El lado más largo, pero solo en una familia de triángulos. ¿Cuál?","Segmento que une dos puntos de una circunferencia. Si pasa por el centro, recibe otro nombre."];
var indexWords=0;var indexAttemps=0;
