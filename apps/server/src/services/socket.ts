import {Server} from 'socket.io'
import {Redis} from 'ioredis'

const pub = new Redis({
  host:'valkey-121dc4f-harsirat663-5fea.g.aivencloud.com',
  port:19802,
  username: 'default',
  password:  process.env.AIVEN_PASSWORD
});
const sub = new Redis({
  host:'valkey-121dc4f-harsirat663-5fea.g.aivencloud.com',
  port:19802,
  username: 'default',
  password:  process.env.AIVEN_PASSWORD
});

class SocketServices{

    private _io : Server;

    constructor(){
      console.log('init socket server');
      this._io = new Server({
        cors :{
          allowedHeaders : ["*"],
          origin : "*",
        },
      });
      sub.subscribe('MESSAGES');
    }

    public initListeners(){
      const io = this.io;
      console.log("Init socket listeners");

      io.on("connection", (socket)=>{
          console.log(`New Socket Connected`,socket.id);
          
         
          socket.on('event:message', async({message}: {message:string})=>{
              console.log("New Mesaage Rec.",message);
              //publish this message on redis
              await pub.publish('MESSAGES', JSON.stringify({message}));
               
          }); 
      });
      sub.on('message',(channel,message)=>{
        if(channel === 'MESSAGES'){
          io.emit("message",message);
        }
      });
    }

    get io(){
      return this._io;
    }
}

export default SocketServices;