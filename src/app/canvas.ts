import {NgtGLOptions} from 'angular-three';
import * as THREE from 'three/webgpu';


@Component({
template:`
<ngt-canvas>


</ngt-canvas>

`

})



export class MyCmp{
  glFactory: NgtGLOptions = (canvas) =>{

   return THREE.WebGPURenderer({
    canvas: canvas as HTMLCanvasElement,
  });






}
