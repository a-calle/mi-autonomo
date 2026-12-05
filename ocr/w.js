// Sirve los datos del idioma desde un archivo propio en vez de descargarlos de fuera.
importScripts('spa-data.js');
var _fetch=self.fetch.bind(self);
self.fetch=function(u,o){
  var url=String((u&&u.url)||u);
  if(url.indexOf('spa.traineddata')>=0){var bin=atob(self.__SPA_B64),a=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return Promise.resolve(new Response(a,{status:200}));}
  return _fetch(u,o);
};
importScripts('worker.min.js');
