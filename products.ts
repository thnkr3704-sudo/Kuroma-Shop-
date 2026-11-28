export type Product = {id:string;name:string;category:string;price:number;minPrice?:number;stock:number;sold:number;description:string;options?:{label:string;price:number;stock:number}[]};
export const categories=["โปรแกรมช่วยเล่นคอม","AD","IOS","ID CODE"];
export const products:Product[]=[
{id:"pc-001",name:"Kuroma PC Utility",category:categories[0],price:12.5,minPrice:149.5,stock:300,sold:3500,description:"สินค้าตัวอย่าง เพิ่มรายละเอียดและคีย์ส่งมอบในระบบหลังบ้าน",options:[{label:"1 Hour",price:5,stock:40},{label:"3 Hour",price:7.5,stock:25},{label:"1 Day",price:25,stock:12}]},
{id:"ad-001",name:"Premium AD Access",category:"AD",price:29.5,stock:120,sold:820,description:"สินค้าดิจิทัลประเภท AD",options:[{label:"Basic",price:29.5,stock:70},{label:"Premium",price:59.5,stock:50}]},
{id:"ios-001",name:"IOS Digital Service",category:"IOS",price:49.5,stock:80,sold:640,description:"สินค้าดิจิทัลประเภท IOS",options:[{label:"Standard",price:49.5,stock:50},{label:"Plus",price:99.5,stock:30}]},
{id:"code-001",name:"ID CODE",category:"ID CODE",price:149.5,stock:35,sold:3500,description:"รหัสดิจิทัลพร้อมส่ง ไม่มีตัวเลือกแพ็กเกจ"}];
