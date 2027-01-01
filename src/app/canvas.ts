import {Component, signal} from "@angular/core";
import {NgtGLOptions, NgtFrameloop} from 'angular-three';
import * as THREE from 'three/webgpu';
import {NgtCanvas} from "angular-three/dom";

@Component({
imports:[NgtCanvas],
template:`
<ngt-canvas [frameloop]="frameloop()" [gl]="glFactory">
</ngt-canvas>
`
})



export class MyCmp{
  frameloop = signal<NgtFrameloop>('never');
  glFactory: NgtGLOptions = (canvas) =>{

   const renderer = new THREE.WebGPURenderer({
    canvas: (canvas as unknown) as HTMLCanvasElement,
  });

   renderer.init().then(()=>{
     this.frameloop.set('always');
   });
   return renderer;
}

}
