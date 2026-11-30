//Creado con Ardora - www.webardora.net
//bajo licencia Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
//para otros usos contacte con el autor
var timeAct=360; timeIni=360; timeBon=0;
var successes=0; successesMax=4; attempts=0; attemptsMax=3;
var score=0; scoreMax=4; scoreInc=1; scoreDec=1
var typeGame=0;
var tiTime=false;
var tiTimeType=0;
var tiButtonTime=true;
var textButtonTime="Comenzar";
var tiSuccesses=false;
var tiAttempts=true;
var tiScore=true;
var startTime;
var colorBack="#80FF80"; colorButton="#0000A0"; colorText="#000000"; colorSele="#0080C0";
var goURLNext=false; goURLRepeat=false;tiAval=false;
var scoOk=0; scoWrong=0; scoOkDo=0; scoWrongDo=0; scoMessage=""; scoPtos=10;
var fMenssage="Verdana, Geneva, sans-serif";
var fActi="Verdana, Geneva, sans-serif";
var fPreg="Verdana, Geneva, sans-serif";
var fEnun="Verdana, Geneva, sans-serif";
var timeOnMessage=5; messageOk="Felicidades"; messageTime="Se acabó el tiempo";messageError="Intentalo de nuevo";messageErrorG="Intentalo de nuevo"; messageAttempts="Intentalo de nuevo"; isShowMessage=false;
var urlOk=""; urlTime=""; urlError=""; urlAttempts="";
var goURLOk="_blank"; goURLTime="_blank"; goURLAttempts="_blank"; goURLError="_blank"; 
borderOk="#008000"; borderTime="#FF0000";borderError="#FF0000"; borderAttempts="#FF0000";
var actMaxWidth="600"; actMaxHeight="";indexQ=0;dirMedia="imagenes_sonidos_resources/media/";
var quest=[["Haz clic únicamente sobre las imágenes que corresponden a polígonos regulares","",""],["De la siguiente lista de figuras tridimensionales, marca solo los cuerpos redondos (los que tienen superficies curvas)","",""],["Selecciona únicamente las imagenes que corresponden a figuras planas (2 dimensiones)","",""],["Selecciona únicamente las imágenes donde se encuentre por lo menos un triángulo","",""]];
var altQuest=["","","",""];
var media=[["MQ==","VHJpYW5ndWxvIEVxdWlsYXRlcm8=","0_triangulo_equilatero.png",""],["Mg==","SGV4w6Fnb25v","0_Hexagono_regular.jpg",""],["Mw==","UGVudMOhZ29ubw==","0_pentagono-regular.png",""],["NA==","VHJhcGVjaW8=","0_trapecio.jpg",""],["NQ==","UmVjdGFuZ3Vsbw==","0_Rectangulo.png",""],["Ng==","VHJpYW5ndWxvIGVzY2FsZW5v","0_Triangulo_escaleno.jpg",""],["Nw==","Q2lsaW5kcm8=","0_Cilindro.png",""],["OA==","Q29ubw==","0_Cono.jpg",""],["OQ==","Q3Vibw==","0_Cubo.jpg",""],["MTA=","RXNmZXJh","0_Esfera.png",""],["MTE=","UGlyYW1pZGU=","0_Piramide.jpg",""],["MTI=","UHJpc21hIHRyaWFuZ3VsYXI=","0_Prisma_triangular.png",""]];
var alt=["","","","","","","","","","","",""];
var dat=[["NA==","MQ==","MQ==","MQ==","MA==","MA=="],["NA==","Mg==","MA==","MQ==","MA==","MA=="],["NA==","Mw==","MA==","MQ==","MA==","MA=="],["NA==","NA==","MA==","MQ==","MA==","MA=="],["NA==","NQ==","MA==","MQ==","MA==","MA=="],["NA==","Ng==","MQ==","MQ==","MA==","MA=="],["NA==","Nw==","MA==","MQ==","MA==","MA=="],["NA==","OA==","MA==","MQ==","MA==","MA=="],["NA==","OQ==","MA==","MQ==","MA==","MA=="],["NA==","MTA=","MA==","MQ==","MA==","MA=="],["NA==","MTE=","MQ==","MQ==","MA==","MA=="],["NA==","MTI=","MQ==","MQ==","MA==","MA=="],["Mg==","Nw==","MQ==","MQ==","MA==","MA=="],["Mg==","OA==","MQ==","MQ==","MA==","MA=="],["Mg==","OQ==","MA==","MQ==","MA==","MA=="],["Mg==","MTA=","MQ==","MQ==","MA==","MA=="],["Mg==","MTE=","MA==","MQ==","MA==","MA=="],["Mg==","MTI=","MA==","MQ==","MA==","MA=="],["Mw==","MQ==","MQ==","MQ==","MA==","MA=="],["Mw==","Mg==","MQ==","MQ==","MA==","MA=="],["Mw==","Mw==","MQ==","MQ==","MA==","MA=="],["Mw==","NA==","MQ==","MQ==","MA==","MA=="],["Mw==","NQ==","MQ==","MQ==","MA==","MA=="],["Mw==","Ng==","MQ==","MQ==","MA==","MA=="],["Mw==","Nw==","MA==","MQ==","MA==","MA=="],["Mw==","OA==","MA==","MQ==","MA==","MA=="],["Mw==","OQ==","MA==","MQ==","MA==","MA=="],["Mw==","MTA=","MA==","MQ==","MA==","MA=="],["Mw==","MTE=","MA==","MQ==","MA==","MA=="],["Mw==","MTI=","MA==","MQ==","MA==","MA=="],["MQ==","MQ==","MQ==","MQ==","MA==","MA=="],["MQ==","Mg==","MQ==","MQ==","MA==","MA=="],["MQ==","Mw==","MQ==","MQ==","MA==","MA=="],["MQ==","NA==","MA==","MQ==","MA==","MA=="],["MQ==","NQ==","MA==","MQ==","MA==","MA=="],["MQ==","Ng==","MA==","MQ==","MA==","MA=="],["MQ==","Nw==","MA==","MQ==","MA==","MA=="],["MQ==","OA==","MA==","MQ==","MA==","MA=="],["MQ==","OQ==","MA==","MQ==","MA==","MA=="],["MQ==","MTA=","MA==","MQ==","MA==","MA=="],["MQ==","MTE=","MA==","MQ==","MA==","MA=="],["MQ==","MTI=","MA==","MQ==","MA==","MA=="]];
var actualBoard=[];actualState=[];indexGame=1;tiAudio=false;
var wordsGame="aW1hZ2VuZXNfc29uaWRvcw=="; wordsStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function giveZindex(typeElement){var valueZindex=0; capas=document.getElementsByTagName(typeElement);
for (i=0;i<capas.length;i++){if (parseInt($(capas[i]).css("z-index"),10)>valueZindex){valueZindex=parseInt($(capas[i]).css("z-index"),10);}}return valueZindex;}
var actorder=[1,2,3,4];var in_act=0;
var imaW=["0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0"];
var imaH=["0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0"];
var info=["","","","","","","","","","","","","","","","","","","","","","","","",""];
