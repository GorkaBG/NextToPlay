@props(['action'])
<x-layout>
    <div class="flex flex-col items-center justify-center mx-auto max-w-sm h-screen space-y-5">
        
        <div class="flex flex-col items-center text-centertext-secondary-content bg-secondary  rounded p-10 shadow-lg">
            <img src="images/NextToPlay.webp" alt="Next To Play, decide tu siguiente juego" width="150" class="center">
            
            <form id="loginForm" action="{{ $action }}" method="POST">
                @csrf
                {{ $slot }}
            </form>        
        </div>
    </div>
</x-layout>