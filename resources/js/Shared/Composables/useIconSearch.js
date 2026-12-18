import { ref, watch } from 'vue'
import debounce from 'lodash-es/debounce';

export function useIconSearch() {
    const iconSearch = ref('');
    const selectedIcon = ref('');
    const iconsOpen = ref('false');
    const results = ref([]);
    const iconPreview = ref('');

    function init(value) {
        selectedIcon.value = value;
        if(value)
            updatePreview(value)
        /*watch(selectedIcon, (newValue) => {
            if (newValue) {
                updatePreview(newValue);
            } else {
                iconPreview = '';
            }
        });*/
        watch(iconSearch, debounce( (value) => {
                showIcons();
            }, 300)
        );
    }

    async function showIcons() {
        if (iconSearch.value.length < 4) {
            results.value = [];
            return;
        }
        const response = await fetch('/api/icons/search?q=' + encodeURIComponent(iconSearch.value));
        results.value = await response.json();
    }

    function selectIcon(icon) {
        selectedIcon.value = icon;
        iconsOpen.value = false;
        updatePreview(icon);
    }

    async function updatePreview(icon) {
        try {
            const res = await fetch(`/icons/svg?name=${icon}`);
            if (res.ok) {
                iconPreview.value = await res.text();
            }
        } catch (e) {
            iconPreview.value = '';
        }
    }

    async function getIcon(icon) {  
        let svgContent = '';
        const res = await fetch(`/icons/svg?name=${icon}`);
        if (res.ok) svgContent = res.text();

        return svgContent;
    }

    return {
        init,  
        selectIcon,
        getIcon,  
        iconSearch,     
        selectedIcon,
        iconPreview,
        iconsOpen,
        results,
    };
}