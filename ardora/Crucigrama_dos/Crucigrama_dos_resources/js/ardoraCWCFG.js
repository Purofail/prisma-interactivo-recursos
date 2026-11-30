//Creado con Ardora - www.webardora.net
//bajo licencia Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
//para otros usos contacte con el autor
var timeAct=360; timeIni=360; timeBon=0;
var successes=0; successesMax=1; attempts=0; attemptsMax=1;
var score=0; scoreMax=1; scoreInc=1; scoreDec=1;
var typeGame=0;
var tiTime=false;
var tiTimeType=0;
var tiButtonTime=true;
var textButtonTime="Comenzar";
var tiSuccesses=false;
var tiAttempts=false;
var tiScore=false;
var startTime; var tiAudio=false;
var colorBack="#FFFDFD"; colorButton="#91962F"; colorText="#000000"; colorSele="#FF8000";
var goURLNext=false; goURLRepeat=false;tiAval=false;
var scoOk=0; scoWrong=0; scoOkDo=0; scoWrongDo=0; scoMessage=""; scoPtos=10;
var fMenssage="Verdana, Geneva, sans-serif";
var fActi="Verdana, Geneva, sans-serif";
var fDefs="Verdana, Geneva, sans-serif";
var fEnun="Verdana, Geneva, sans-serif";
var timeOnMessage=5; messageOk=""; messageTime=""; messageError=""; messageErrorG=""; messageAttempts=""; isShowMessage=false;
var urlOk=""; urlTime=""; urlError=""; urlAttempts="";
var goURLOk="_blank"; goURLTime="_blank"; goURLAttempts="_blank"; goURLError="_blank"; 
borderOk="#008000"; borderTime="#FF0000";borderError="#FF0000"; borderAttempts="#FF0000";
var wordsGame="Q3J1Y2lncmFtYV9kb3M="; wordsStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function giveZindex(typeElement){var valueZindex=0; capas=document.getElementsByTagName(typeElement);
for (i=0;i<capas.length;i++){if (parseInt($(capas[i]).css("z-index"),10)>valueZindex){valueZindex=parseInt($(capas[i]).css("z-index"),10);}}return valueZindex;}
var col=0; row=0; writeDir=0;
var cw=[["","","","QQ==","","","","","","","","",""],["","","","TA==","","","","","Qw==","","","",""],["","","","VA==","","","","","Tw==","","","",""],["","","","VQ==","","","","","Ug==","","","",""],["","","","Ug==","","","","","Tw==","","","",""],["","","UA==","QQ==","Ug==","QQ==","TA==","RQ==","TA==","QQ==","","",""],["","","","","","","","","QQ==","","","",""],["","","","","","","","","Ug==","RQ==","Qw==","VA==","QQ=="],["","","","","","UA==","","","SQ==","","RQ==","",""],["UA==","Tw==","Uw==","VA==","VQ==","TA==","QQ==","RA==","Tw==","","Tg==","",""],["","","","","","QQ==","","","","","VA==","",""],["","","","UA==","VQ==","Tg==","VA==","Tw==","","","Ug==","",""],["","","","","","Tw==","","","","","Tw==","",""]];
var x1=[3,9,1,4,4,9,11,6];
var y1=[6,8,10,12,1,2,8,9];
var x2=[10,13,9,8,4,9,11,6];
var y2=[6,8,10,12,6,10,13,13];
var imaCW=["","","","","","","",""];
var audioCW=["","","","","","","",""];
var defCW=["Líneas rectas que nunca se cruzan","Línea infinita formada por una sucesión continua de puntos que van en una misma dirección, sin presentar curvas ni ángulos","Afirmación que se acepta como verdadera sin necesidad de demostración","Elemento fundamental que indica una posición exacta en el espacio y no tiene dimensiones","Distancia vertical que mide qué tan alto es un objeto","Conclusión que se deduce de forma directa y fácil de algo que ya se demostró o se aceptó antes","Punto, lugar o zona que se encuentra en el medio de algo, o bien la parte más alejada de los límites y bordes","Representación gráfica o un concepto geométrico que tiene dos dimensiones y se extiende de forma plana"];
var altCW=["","","","","","","",""];
var colNum=13;
var rowNum=13;
