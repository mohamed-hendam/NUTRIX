<template>
  <div class="home">
    <UpperBanner />
    <DialogPlan />
    <BlogPosts />
    <MobileDownload />
    <WorkoutRec />
    <DietRec />
    <FaQ />
  </div>
</template>

<script setup>
import UpperBanner from "../components/home/UpperBanner.vue";
import DialogPlan from "../components/home/DialogPlan.vue";
import BlogPosts from "../components/home/BlogPosts.vue";
import MobileDownload from "../components/home/MobileDownload.vue";
import WorkoutRec from "../components/home/Chalenges.vue";
import DietRec from "../components/home/RecommendationPage.vue";
import FaQ from "../components/home/FaQ.vue";
</script>
