<template>
  <aside 
    :class="[
      'bg-white shadow-lg transition-all duration-300 ease-in-out flex flex-col z-50 relative',
      isCollapsed ? 'w-16' : 'w-64'
    ]"
  >
    <!-- Header with TaskHub logo -->
    <div class="p-4 border-b border-gray-200">
      <div class="flex items-center justify-between">
        <NuxtLink to="/" class="flex items-center">
          <h1 
            :class="[
              'font-bold text-gray-800 transition-opacity duration-300',
              isCollapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'
            ]"
          >
            TaskHub
          </h1>
        </NuxtLink>
        <button 
          @click="toggleCollapse"
          class="p-1 rounded-md hover:bg-gray-100 transition-colors"
        >
          <ChevronLeft 
            :class="[
              'w-5 h-5 text-gray-600 transition-transform duration-300',
              isCollapsed ? 'rotate-180' : ''
            ]"
          />
        </button>
      </div>
    </div>

    <!-- Navigation Menu -->
    <nav class="flex-1 p-4">
      <div class="space-y-2">
        <div 
          v-for="item in menu" 
          :key="item.label"
          class="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
          :class="item.active ? 'bg-blue-50 text-blue-600' : 'text-gray-700'"
        >
          <component :is="item.icon" class="w-5 h-5 flex-shrink-0" />
          <span 
            :class="[
              'font-medium transition-opacity duration-300',
              isCollapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'
            ]"
          >
            {{ item.label }}
          </span>
        </div>
      </div>

      <!-- Labels Section -->
      <div class="mt-8">
        <h2 
          :class="[
            'text-sm font-semibold text-gray-500 mb-3 transition-opacity duration-300',
            isCollapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'
          ]"
        >
          Labels
        </h2>
        <div class="space-y-2">
          <div 
            v-for="label in labels" 
            :key="label.name" 
            class="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
            :class="label.active ? 'bg-blue-50' : ''"
          >
            <div 
              :class="[
                'w-3 h-3 rounded-sm flex-shrink-0',
                label.color
              ]"
            ></div>
            <span 
              :class="[
                'text-sm text-gray-700 transition-opacity duration-300',
                isCollapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'
              ]"
            >
              {{ label.name }}
            </span>
          </div>
        </div>
      </div>
    </nav>

    <!-- User Profile and Logout -->
    <div class="p-4 border-t border-gray-200">
      <!-- User Profile -->
      <div 
        :class="[
          'flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors mb-2',
          isCollapsed ? 'justify-center' : ''
        ]"
      >
        <div class="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
          <span class="text-white text-sm font-medium">JD</span>
        </div>
        <div 
          :class="[
            'transition-opacity duration-300',
            isCollapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'
          ]"
        >
          <p class="text-sm font-medium text-gray-800">Josh Doe</p>
          <ChevronDown class="w-4 h-4 text-gray-500" />
        </div>
      </div>

      <!-- Logout Button -->
      <!-- <button 
        :class="[
          'flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-red-500 transition-colors w-full',
          isCollapsed ? 'justify-center' : ''
        ]"
      >
        <LogOut class="w-5 h-5 flex-shrink-0" />
        <span 
          :class="[
            'text-sm transition-opacity duration-300',
            isCollapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'
          ]"
        >
          Logout
        </span>
      </button> -->
    </div>
  </aside>
</template>

<script setup>
import { ref } from 'vue'
import { Settings, ChevronLeft, ChevronDown, LogOut } from 'lucide-vue-next'

const isCollapsed = ref(false)

const toggleCollapse = () => {
  isCollapsed.value = !isCollapsed.value
}

const menu = [
  { label: 'Settings', icon: Settings, active: false }
]

const labels = [
  { name: 'All', color: 'bg-blue-500', active: true },
  { name: 'Work', color: 'bg-blue-300', active: false },
  { name: 'Personal', color: 'bg-blue-300', active: false },
  { name: 'Urgent', color: 'bg-blue-300', active: false }
]
</script>
