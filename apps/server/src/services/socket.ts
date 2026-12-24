import {Server} from 'socket.io'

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
  }

  public initListeners(){
    const io = this.io;
    console.log("Init socket listeners");

    io.on("connection", (socket)=>{
        console.log(`New Socket Connected`,socket.id);
        socket.on('event:message', async({message}: {message:string})=>{
            console.log("New Mesaage Rec.",message);
        }); 
    });
  }
  get io(){
    return this._io;
  }
}

export default SocketServices;