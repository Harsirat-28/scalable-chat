'use client'
import React from 'react'
import {useCallback,useEffect,useContext,useState} from 'react';
import {io,Socket} from 'socket.io-client'


interface SocketProviderProps{
    children?: React.ReactNode 
}

interface ISocketContext{
    sendMessage : (msg: string) => any;
}

const SocketContext = React.createContext<ISocketContext |null>(null);

export const useSocket =()=>{
    const state = useContext(SocketContext)
    if(!state) throw new Error(`state is undefined`);
    return state;
};

export const SocketProvider  : React.FC<SocketProviderProps> = ({children})=>{

    const [socket,setSocket] = useState<Socket>()

    const sendMessage : ISocketContext["sendMessage"] = useCallback((msg)=>{
        console.log("send msg",msg);
        if(socket){
            socket.emit('event :message',{message : msg});
        }
    },[socket]);

    useEffect(()=>{
        console.log("Socket useEffect is running");
        const _socket = io('http://localhost:8000');
         _socket.on('connect', () => {
        console.log("CONNECTED:", _socket.id);
    });
      _socket.on('connect_error', (error) => {
        console.log("CONNECTION ERROR:", error.message);
    });
    setSocket(_socket)
        return ()=>{
            _socket.disconnect();
            setSocket(undefined);
        };
    },[])


    return (
        <SocketContext.Provider value ={{sendMessage}}>
             {children}
        </SocketContext.Provider>
    );
};
