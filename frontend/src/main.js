import { createApp } from 'vue';
import App from './App.vue';
import { router } from './router';
import 'vue-sonner/style.css';
import './styles/shadcn.css';
import './styles/scrollbar.css';
import './styles/builder.css';
import './styles/invitation.css';
import './styles/invitation-fx.css';
import './styles/cover-layouts.css';
import './styles/cultural.css';
import './styles/cultural-intro.css';

createApp(App).use(router).mount('#app');
