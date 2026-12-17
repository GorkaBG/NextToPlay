//
/*import Alpine from 'alpinejs';

window.Alpine = Alpine;
Alpine.start();
*/

import { createInertiaApp } from '@inertiajs/vue3'
import { Link } from '@inertiajs/vue3'
import { ZiggyVue } from '../../vendor/tightenco/ziggy';
import MainLayout from '@/Shared/Layouts/MainLayout.vue'

createInertiaApp({
    progress: {
        delay: 250,
        color: "#29d",
        includeCSS: true,
        showSpinner: true,
    },
    withApp(app) {
        app.component('Link', Link);
        app.use(ZiggyVue);
    },
    layout: () => MainLayout,
    title: title => title + " - NextToPlay: Decide rápidamente tu siguiente juego"
});
/*
window.reorder_games = function(id, group_id, position){
    fetch('/games/reorder',{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json' 
        },
        body: JSON.stringify({ 
            id: id, 
            group_id: group_id,
            position: position 
        })
    });
}
*/