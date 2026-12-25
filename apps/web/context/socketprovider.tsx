'use client'
import React from 'react'
import {useCallback,useEffect,useContext,useState} from 'react';
import {io,Socket} from 'socket.io-client'


interface SocketProviderProps{
    children?: React.ReactNode 
}

interface ISocketContext{
    sendMessage : (msg: string) => any;
    messages : string[];
}

const SocketContext = React.createContext<ISocketContext |null>(null);

export const useSocket =()=>{
    const state = useContext(SocketContext)
    if(!state) throw new Error(`state is undefined`);
    return state;
};

export const SocketProvider  : React.FC<SocketProviderProps> = ({children})=>{

    const [socket,setSocket] = useState<Socket>()
    const [messages,setMessages] = useState<string[]>([])

    const sendMessage : ISocketContext["sendMessage"] = useCallback((msg)=>{
        console.log("send msg",msg);
        if(socket){
            socket.emit('event :message',{message : msg});
        }
    },[socket]);
        
    const onMessageRec = useCallback((msg:string)=>{
          console.log('From Server Msg Rec',msg)
          const {message} = JSON.parse(msg) as {message : string};
          setMessages(prev => [...prev,message]);
    },[])

    useEffect(()=>{
        console.log("Socket useEffect is running");
        const _socket = io('https://super-duper-space-palm-tree-6954r65w57vpf5v65-8000.app.github.dev/');

        _socket.on('message',onMessageRec);

    setSocket(_socket);
        return ()=>{
            _socket.off('message',onMessageRec);
            _socket.disconnect();
            setSocket(undefined);
        };
    },[])


    return (
        <SocketContext.Provider value ={{sendMessage, messages}}>
             {children}
        </SocketContext.Provider>
    );
};
