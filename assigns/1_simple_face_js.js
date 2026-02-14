function initFunc()
{
	var canvas = document.getElementById("myCanvas");

	if( canvas.getContext){
		var ctx = canvas.getContext("2d");

		/* draw face	*/
		var Kx = 100;
		var Ky = 200;
		ctx.beginPath();
		ctx.fillStyle = '#FF0000';
		ctx.arc(75+Kx, 75+Ky, 50, 0, Math.PI*2, true);		//Outer Circle
		ctx.moveTo(110+Kx, 75+Ky);
		ctx.arc(75+Kx, 75+Ky, 35, 0, Math.PI, false);		//Mouth
		ctx.moveTo(65+Kx, 65+Ky);
		ctx.arc(60+Kx, 65+Ky, 5, 0, Math.PI*2, true);		//left eye
		ctx.moveTo(95+Kx, 65+Ky);
		ctx.arc(90+Kx, 65+Ky, 5, 0, Math.PI*2, true);		//right eye
		ctx.fill();
		ctx.stroke();

	}
	else
		alert("your browser don't support HTML5 canvas features");
}