import {createService} from './core/model.js';
import {installListener} from './core/storage.js';
installListener(chrome,createService(chrome));
