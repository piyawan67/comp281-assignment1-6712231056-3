import { getContext, FPS,mouse} from "./utils-module.js";

// กำหนดชื่อเรื่องของเอกสาร HTML
document.title = "A01 - App Graphics 2D";
// กำหนดให้ฟังก์ชัน main ทำงานเมื่อ DOM ถูกโหลดเสร็จสมบูรณ์
document.addEventListener("DOMContentLoaded", main);

// ฟังก์ชันหลักที่ใช้ในการเริ่มต้นแอปพลิเคชัน ทำงานเมื่อ DOM ถูกโหลดเสร็จสมบูรณ์
function main(ev) {
	// เข้าถึง context ของ canvas ที่มี id เป็น "myCanvas"
	const ctx = getContext("#myCanvas");
	let mousePos = {x:0,y:0};
	// เพิ่ม event listener สำหรับการเคลื่อนที่ของเมาส์บน canvas
	document.addEventListener("mousemove", function(evt){
		mousePos.x = evt.offsetX;
		mousePos.y = evt.offsetY;
	});

	// กำหนดค่าเริ่มต้นสำหรับแอปพลิเคชันในรูปแบบของอ็อบเจกต์ config
	const config = {
		width : 800,
		height : 600,
		bgColor : "white",
		debug : true,
	};

	// กำหนดขนาดของ canvas ตามค่า config
	ctx.canvas.width = config.width;
	ctx.canvas.height = config.height;

	function draw() {
		// ใช้ FPS สำหรับการวัดอัตราเฟรมต่อวินาที
		FPS.update();

		// กำหนดสีพื้นหลังของ canvas และใช้ fillRect เพื่อเติมสีพื้นหลัง
		ctx.fillStyle = config.bgColor;
		ctx.fillRect(0, 0, config.width, config.height);

		//ท้องฟ้า
		ctx.fillStyle = "#7ac1ddff";
		ctx.fillRect(0, 0, config.width, 300);

		ctx.font = "15px Arial";
		ctx.fillStyle = "black";
		ctx.fillText(`Mouse: ${mousePos.x}, ${mousePos.y}`, 10, 15);

		//พื้นดิน
		ctx.fillStyle = "#47401eff";
		ctx.fillRect(0, 300, config.width, 300);
		ctx.strokeStyle = "black";
		ctx.strokeRect(0, 300, config.width, 300);


		//ภูเขาลูกแรก
		ctx.beginPath();
		ctx.moveTo(5, 300);//ซ้าย
		ctx.lineTo(200, 100);//บน
		ctx.lineTo(500, 300);//ขวา
		ctx.closePath();
		ctx.fillStyle = "#215920ff";
		ctx.fill();
		ctx.strokeStyle = "black";
		ctx.stroke();

		//ภูเขาลูกที่สอง
		ctx.beginPath();
		ctx.moveTo(350,300);//ซ้าย
		ctx.lineTo(850, 300);//ขวา
		ctx.lineTo(550, 100);//บน
		ctx.closePath();
		ctx.fillStyle = "#6cba69ff";
		ctx.fill();
		ctx. strokeStyle = "black";
		ctx.stroke();
		
		//แม่น้ำ
		ctx.beginPath();
		ctx.moveTo(-500, 600);
		ctx.bezierCurveTo(150, 400, 300, 500, 1250, 600);//โค้ง
		ctx.lineTo(750, 600);
		ctx.closePath();
		ctx.fillStyle = "#8dc3e3ff";
		ctx.fill();
		ctx.strokeStyle = "black";
		ctx.stroke();

		//พระอาทิตย์
		ctx.beginPath();
		ctx.arc(700, 80, 40, 0, Math.PI * 2);
		ctx.fillStyle = "#b91c16ff";
		ctx.fill();
		ctx.strokeStyle = "black";
		ctx.stroke();

		//บ้าน
		ctx.fillStyle = "#e89ccbff";
		ctx.fillRect(50, 380, 150, 100);
		ctx.strokeStyle = "balack";
		ctx.strokeRect(50, 380, 150, 100);
		
		//หลังคา
		ctx.beginPath();
		ctx.moveTo(45, 380);//ซ้าย
		ctx.lineTo(130, 300);//บน
		ctx.lineTo(205, 380);//ขวา
		ctx.closePath();
		ctx.fillStyle = "#9b91f1ff";
		ctx.fill();
		ctx.strokeStyle = "black";
		ctx.stroke();

		//ประตู
		ctx.fillStyle = "rgba(97, 42, 5, 1)";
		ctx.fillRect(100, 430, 50, 50);
		ctx.strokeStyle = "black";
		ctx.strokeRect(100, 430, 50, 50);
		ctx.beginPath();
		ctx.fillStyle = "rgba(255, 255, 255, 1)";
		ctx.arc(140, 455, 5, 0, Math.PI * 2);
		ctx.fillstayle = "black";
		ctx.fill();
		ctx.strokeStyle = "black";
		ctx.stroke();

		//ต้นไม้
		ctx.fillStyle = "rgba(97, 42, 5, 1)";
		ctx.fillRect(600, 380, 20, 100);
		ctx.strokeStyle = "black";
		ctx.strokeRect(600, 380, 20, 100);
		ctx.beginPath();
		ctx.arc(610, 350, 40, 0, Math.PI * 2);
		ctx.fillStyle = "rgba(0, 153, 0, 1)";
		ctx.fill();
		ctx.strokeStyle = "black";
		ctx.stroke();

		//กิ่งไม้ข้างซ้าย
		ctx.beginPath();
		ctx.moveTo(600, 400);
		ctx.lineTo(570, 380);
		ctx.linewidth = 10;
		ctx.strokeStyle = "brown";
		ctx.stroke();

		//กิ่งไม้ข้างขวา
		ctx.beginPath();
		ctx.moveTo(620, 400);
		ctx.lineTo(650, 380);
		ctx.linewidth = 10;
		ctx.strokeStyle = "brown";
		ctx.stroke();

		//ใบซ้าย
		//ctx.beginPath();
		//ctx.arc(570, 370, 20, 0, Math.PI * 2);
	   // ctx.fillStyle = "rgba(0, 153, 0, 1)";
	    //ctx.fill();
	    //ctx.strokeStyle = "black";
	    //ctx.stroke();

		//ใบขวา
		//ctx.beginPath();
		//ctx.arc(650, 370,20, 0, Math.PI * 2);
		//ctx.fillStyle = "rgba(0, 153, 0, 1)";
		//ctx.fill();
		//ctx.strokeStyle = "black";
		//ctx.stroke();
		
		// ใบไม้ขวาขยับขึ้นลง
		const a = performance.now() * 0.002;
		const LeafLeftY = 370 + Math.sin(a) * 10;
		ctx.beginPath();
		ctx.arc(650, LeafLeftY, 20, 0, Math.PI * 2);
		ctx.fillStyle = "rgb(0, 153, 0)";
		ctx.fill();
		ctx.strokeStyle = "black";
		ctx.stroke();

		// ใบไม้ซ้ายขยับขึ้นลง
		const t = performance.now() * 0.002; // เพิ่มตัวแปรเวลา
        const leafLeftY = 380 + Math.sin(t) * 10; // ขยับขึ้นลง
        ctx.beginPath();
        ctx.arc(570, leafLeftY, 20, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0, 153, 0, 1)"; // ลบสี่เหลี่ยมออก
        ctx.fill();
        ctx.strokeStyle = "black";
        ctx.stroke();
		
		//หญ้า
		ctx.fillStyle = "rgba(0, 153, 0, 1)";
		ctx.fillRect(300, 350, 200, 100);
		ctx.strokeStyle = "black";

		//ต้นข้าว
		ctx.beginPath();
		ctx.moveTo(337, 396);//ซ้าย
		ctx.lineTo(345, 430);//ล่าง
		ctx.lineTo(370, 400);//ขวา
		ctx.strokeStyle = "yellow";
		ctx.linewidth = 40;
		ctx.stroke();

//ต้นข้าว
		ctx.beginPath();
		ctx.moveTo(409, 401);  //ซ้าย
		ctx.lineTo(428, 429); // ล่าง
		ctx.lineTo(449, 398); //ขวา
		ctx.strokeStyle = "yellow";
		ctx.linewidth = 40;
		ctx.stroke();

		//ปลาว่ายน้ำ
		const fishY = 570 + Math.sin(t) * 10;
		const fishX = 150 + (t * 30) % (config.width + 100) - 100;
		ctx.save();

		
		//ปลา
		ctx.save();
		ctx.translate(fishX, fishY);
		ctx.scale(1.5, 1);
		ctx.beginPath();
		ctx.arc(0, 0, 15, 0, Math.PI * 2);
		 ctx.fillStyle = "orange";
		 ctx.fill();
		 ctx.strokeStyle = "black";
		 ctx.stroke();
		ctx.restore();
		
		//หางปลา
		ctx.save();
		ctx.translate(fishX, fishY);
		ctx.beginPath();
		ctx.moveTo(0, 0);
		ctx.lineTo(-25, -20);
		ctx.lineTo(-25, 20);
		ctx.closePath();
		ctx.fillStyle = "orange";
		ctx.fill();
		ctx.strokeStyle = "black";
		ctx.stroke();
		ctx.restore();

		

	

		






		
		

		

	





		// วาดรูปจากส่วนนี้ไป **แนะนำให้วาดจากรูปที่อยู่ด้านหลังไปด้านหน้าตามลำดับ**
		// ใช้ภาพจาก MP1-app-graphics-2d.jpg เป็นแนวทางในการวาดรูป แต่จะวาดอย่างไรก็ได้ตามต้องการ

		// TODO:
		

		// เขตสิ้นสุดของการวาดรูป


		// แสดงข้อความ FPS บน canvas ถ้า config.debug เป็น true
		if (config.debug) FPS.show(ctx, 10, 28);

		// ใช้ requestAnimationFrame เพื่อเรียกใช้ฟังก์ชัน draw ต่อไป
		requestAnimationFrame(draw);
	}
	// เริ่มต้นการวาดภาพบน canvas
	draw();
}