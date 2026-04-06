<template>
  <v-container>
    <h1 style="position: absolute; top: 10%; left: 50%; transform: translate(-50%, -50%); font-size: 72px;">Moota Chill Chill</h1>
    <div style="position: absolute; top: 20%; left: 15%; transform: translate(-50%, -50%);">
      <h1 style="font-size: 40px;">หัวข้อสนทนา</h1>
    </div>
    <v-row>
      <v-col cols="12" sm="3" md="4" class="d-flex justify-center" style="margin-top: 150px; margin-left: -55px;">
        <v-card
          class="d-flex justify-center align-center"
          width="200"
          height="70"
          outlined
        >
        </v-card>
      </v-col>
      <v-col cols="10" sm="4" md="3" class="d-flex justify-center" style="margin-top: 160px; margin-left: -260px;">
        <v-text-field label="พิมพ์ข้อความที่นี่..." variant="outlined" single-line></v-text-field>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12" sm="3" md="4" class="d-flex justify-center" style="margin-top: -100px; margin-left: 600px;">
        <v-card
          class="d-flex justify-center align-center"
          width="800"
          height="400"
          outlined
        >
        </v-card>
      </v-col>
      <v-col cols="10" sm="4" md="3" class="d-flex justify-center" style="margin-top: -90px; margin-left: 605px;">
        <v-text-field label="พิมพ์ข้อความที่นี่..." variant="outlined" single-line></v-text-field>
      </v-col>
      <v-col cols="10" sm="4" md="3" class="d-flex justify-center" style="margin-top: -90px; margin-left: 740px;">
        <v-btn density="default">send</v-btn>
      </v-col>
    </v-row>
  </v-container>
</template>
