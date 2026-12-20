require('reflect-metadata');
const {NestFactory}=require('@nestjs/core');
const {Controller,Post,Body,Module,BadRequestException,ConflictException}=require('@nestjs/common');
const Orders=require('./orders.cjs');

class OrdersController {
  orders=new Orders();
  add(body) {
    try { return this.orders.create(body); }
    catch (err) {
      if (err instanceof RangeError) throw new BadRequestException(err.message);
      throw new ConflictException(err.message);
    }
  }
}
Controller('orders')(OrdersController);
const proto=OrdersController.prototype;
Body()(proto,'add',0);
Post()(proto,'add',Object.getOwnPropertyDescriptor(proto,'add'));
class AppModule {}
Module({controllers:[OrdersController]})(AppModule);

async function start(){
  const app=await NestFactory.create(AppModule);
  app.enableShutdownHooks();
  await app.listen(3000,'127.0.0.1');
}
if (require.main===module) start();
module.exports=AppModule;
