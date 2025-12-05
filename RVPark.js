/* eslint-disable no-redeclare */
class Public {
  constructor() {
    this.spltter = [
      '',
      '',
      '',
      '',
      'multi',
  ];
    this.multi = "";
    this.fiftyAmp = randomRangeWithIncrements(0, 15, 1);
    this.thirtyAmp = randomRangeWithIncrements(0, 20, 1);
    this.twentyAmp = randomRangeWithIncrements(0, 20, 1);
    this.fifteenAmp = randomRangeWithIncrements(0, 20, 1);
    this.tent = randomRangeWithIncrements(0, 20, 1);
    this.split = randomRangeWithIncrements(1, 32, 1)
    this.demandRecept =[];
    if (this.fiftyAmp == 0){
      this.fifty = "";
    }else{
      this.fifty = this.fiftyAmp + " - 14-50R<br>";
    }
    if (this.fifteenAmp !=0) {
      if (this.split > 20 ){
      this.multi = this.fifteenAmp + " - 14-15R fed from a multi-wire branch circuit<br>";
      this.fifteenSplit = this.fifteenAmp*2;
    } else {
      this.multi = this.fifteenAmp + " - 14-15R<br>";
      this.fifteenSplit = this.fifteenAmp;
    }} else {
      this.multi ="";
    }
    if (this.thirtyAmp == 0){
      this.thirty = "";
    }else{
      this.thirty = this.thirtyAmp + " - TT-30R<br>";
    }
    if (this.twentyAmp == 0){
      this.twenty = "";
    }else{
      this.twenty = this.twentyAmp+" - 14-20R<br>";
    }
    if (this.tent == 0){
      this.tenttext = "";
    }else{
      this.tenttext = this.tent+" - tenting sites<br>";
    }
    for (let i = 0; i < this.fiftyAmp; i++) {
      this.demandRecept.push(12000);
    }
    for (let i = 0; i < this.thirtyAmp; i++) {
      this.demandRecept.push(3600);
    }
    for (let i = 0; i < this.twentyAmp; i++) {
      this.demandRecept.push(2400);
    }
    for (let i = 0; i < this.fifteenSplit; i++) {
      this.demandRecept.push(1800);
    }
    console.log(this.demandRecept);
  this.first9 = [];
  this.next6 = [];
  this.next20 = [];
  this.next40 = [];
  this.next75 = [];
  this.next50 = [];
  this.over200 = [];
  this.rvDemand = 0;
  this.dloop = 0;
  this.help50 = '';
  this.sixDemand = 0;
  for (var x = 0; x < 9; x++) {
    var tempMax = Math.max(...this.demandRecept);
    this.rvDemand =this.rvDemand+tempMax * 1;
    this.first9.push(this.demandRecept.shift());
    this.dloop++;
  }
  if (Math.max(...this.demandRecept)>5000){
    do {
      var tempMax = Math.max(...this.demandRecept);
      this.rvDemand =this.rvDemand+tempMax * .8;
      this.sixDemand = this.sixDemand+tempMax * .8;
      this.next6.push(this.demandRecept.shift());
      this.dloop++;
    }
    while (Math.max(...this.demandRecept)>5000); 
    this.helpFifty = this.dloop-9;
    this.help50 = "bob"
  }
    if (this.dloop < 15 && this.demandRecept.length > 0) do{
  var tempMax = Math.max(...this.demandRecept);
      this.rvDemand =this.rvDemand+tempMax * .9;
      this.sixDemand = this.sixDemand+tempMax * .9;
      this.next6.push(this.demandRecept.shift());
      this.dloop++;
}
while (this.dloop < 15 && this.demandRecept.length > 0);
//console.log(this.next6)
if (this.dloop < 35 && this.demandRecept.length > 0) do{
  var tempMax = Math.max(...this.demandRecept);
      this.rvDemand =this.rvDemand+tempMax * .8;
      this.next20.push(this.demandRecept.shift());
      this.dloop++;
}
while (this.dloop < 35 && this.demandRecept.length > 0);
//console.log(this.next20)
if (this.dloop < 75 && this.demandRecept.length > 0) do{
  var tempMax = Math.max(...this.demandRecept);
      this.rvDemand =this.rvDemand+tempMax * .75;
      this.next40.push(this.demandRecept.shift());
      this.dloop++;
}
while (this.dloop < 75 && this.demandRecept.length > 0);
//console.log(this.next40)
if (this.dloop < 150 && this.demandRecept.length > 0) do{
  var tempMax = Math.max(...this.demandRecept);
      this.rvDemand =this.rvDemand+tempMax * .6;
      this.next75.push(this.demandRecept.shift());
      this.dloop++;
}
while (this.dloop < 150 && this.demandRecept.length > 0);
this.rvDemand = this.rvDemand + this.tent*600 
  //console.log(this.dloop);
console.log(this.rvDemand);
this.Help9 = this.first9.reduce((a, b) => a + b, 0);
this.Help6 = this.next6.reduce((a, b) => a + b, 0);
this.Help20 = this.next20.reduce((a, b) => a + b, 0);
this.Help40 = this.next40.reduce((a, b) => a + b, 0);
this.Help75 = this.next75.reduce((a, b) => a + b, 0);
if (this.help50=='') {
  this.help50="Next 6 at a demand of 90% = <b>"+this.sixDemand+" W</b><br>";
} else {
  this.help50 = "Next 6 of the next highest receptacles at a demand of 80% for 50 Amp or 90% for any others = <b>"+this.sixDemand+"W</b><br>";
}
this.rvHelp ="'First nine of the highest receptacles at a dmeand of 100% =<b> "+this.Help9+"W</b><br> "+this.help50+" The next 20 receptacles at a demand of 80% =<b> "+this.Help20*.8+"W</b><br> The next 40 receptacles at a demand of 75% =<b> "+this.Help40*.75+"W</b><br>The next 75 receptacles at a demand of 60% =<b> "+this.Help75*.6+"W</b><br>Plus each tenting site at 600 W each = <b>"+this.tent*600+" W</b>'";
}
}
/*function getRandomItem(arr) {
  // get random index value
  const randomIndex = Math.floor(Math.random() * arr.length);

  // get random item
  const item = arr[randomIndex];
  return item;
}*/
function randomRangeWithIncrements(min, max, inc) {
  min = min || 0;
  inc = inc || 1;
  if (!max) {
    return new Error("need to define a max");
  }
  return Math.floor((Math.random() * (max - min)) / inc) * inc + min;
}
export default Public;
