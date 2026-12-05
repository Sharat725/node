const buffer=Buffer.from("hello");
buffer[0]=65;
console.log(buffer);
console.log(buffer.toString());

const buffer1=Buffer.alloc(10)
console.log(buffer1);
console.log(buffer.toString());
console.log(buffer.length);
console.log(buffer);



