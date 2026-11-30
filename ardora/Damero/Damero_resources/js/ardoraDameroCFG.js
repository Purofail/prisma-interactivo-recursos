//Creado con Ardora - www.webardora.net
//bajo licencia Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
//para otros usos contacte con el autor
var timeAct=120; timeIni=120; timeBon=0;
var successes=0; successesMax=0; attempts=0; attemptsMax=1;
var score=0; scoreMax=1; scoreInc=1; scoreDec=0
var typeGame=0;
var tiTime=true;
var tiTimeType=1;
var tiButtonTime=true;
var textButtonTime="Comenzar";
var tiSuccesses=true;
var tiAttempts=false;
var tiScore=false;
var startTime;
var colorBack="#8080C0"; colorButton="#FF5E5E"; colorText="#FFFFFF"; colorSele="#22FD02";
var goURLNext=false; goURLRepeat=false;tiAval=false;
var scoOk=0; scoWrong=0; scoOkDo=0; scoWrongDo=0; scoMessage=""; scoPtos=10;
var fMenssage="Verdana, Geneva, sans-serif";
var fActi="Verdana, Geneva, sans-serif";
var fEnun="Verdana, Geneva, sans-serif";
var timeOnMessage=5; messageOk="Completado"; messageTime=""; messageError="Te equivocaste"; messageErrorG="Te equivocaste"; messageAttempts=""; isShowMessage=false;
var urlOk=""; urlTime=""; urlError=""; urlAttempts="";
var goURLOk="_blank"; goURLTime="_blank"; goURLAttempts="_blank"; goURLError="_blank"; 
borderOk="#008000"; borderTime="#FF0000";borderError="#FF0000"; borderAttempts="#FF0000";
var xCell=["Rw==","RQ==","Tw==","TQ==","RQ==","VA==","Ug==","SQ==","QQ==","IA==","RQ==","VQ==","Qw==","TA==","SQ==","RA==","SQ==","QQ==","Tg==","QQ=="];
var que=["Su area es lado por lado","Unidad de medida de angulos","Figura sin lados","Triangulo de lados iguales","Rectas que nunca se intersectan","Angulos menores a 90 grados","Angulo igual a 90 grados"];
var yCell=["Q1VBRFJBRE8=","R1JBRE9T","Q0lSQ1VMTw==","RVFVSUxBVEVSTw==","UEFSQUxFTEFT","QUdVRE8=","UkVDVE8="];
var pos=[["13","12","9","16","7","18","0","3"],["1","0","0","0","0","0"],["0","8","0","0","0","14","0"],["2","0","0","15","0","0","6","5","0","0"],["0","0","0","0","0","11","0","0","0"],["0","0","0","0","0"],["0","0","0","0","0"]];
var upos=[["","","","","","","",""],["","","","","",""],["","","","","","",""],["","","","","","","","","",""],["","","","","","","","",""],["","","","",""],["","","","",""]];
var uCell=["","","","","","","","","","","","","","","","","","","",""];
var colCount=10;
var showE=true;
var typeD=0;var tiCor=true;
var colDef=0; col=1; row=1; inQue=0; colorError="#FF0000";
var wordsGame="RGFtZXJv"; wordsStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function giveZindex(typeElement){var valueZindex=0; capas=document.getElementsByTagName(typeElement);
for (i=0;i<capas.length;i++){if (parseInt($(capas[i]).css("z-index"),10)>valueZindex){valueZindex=parseInt($(capas[i]).css("z-index"),10);}}return valueZindex;}
