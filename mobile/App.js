import React from 'react';
import { SafeAreaView, ScrollView, View, Text, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
const Tile=({title,desc})=><View style={s.tile}><Text style={s.tileTitle}>{title}</Text><Text style={s.desc}>{desc}</Text></View>;
export default function App(){return <SafeAreaView style={s.safe}><StatusBar style="dark"/><ScrollView contentContainerStyle={s.wrap}>
  <Text style={s.kicker}>SMART CAMPUS · COLLEGE ERP</Text><Text style={s.title}>Your campus, connected.</Text><Text style={s.sub}>Mobile app starter · Demo mode</Text>
  <View style={s.banner}><Text style={s.bannerTitle}>Welcome to SmartCampus</Text><Text style={s.desc}>Timetable, attendance, placements and campus updates in one place.</Text></View>
  <Text style={s.heading}>Quick access</Text><Tile title="Attendance" desc="QR, GPS and face verification workflow"/> <Tile title="Today's timetable" desc="Class schedule will appear after admin setup"/><Tile title="Placements" desc="Company criteria, eligibility and applications"/><Tile title="Campus notifications" desc="College, sports and event announcements"/><Tile title="Forms & events" desc="Student registrations and feedback forms"/>
  <Text style={s.foot}>Connect this app to your Django API before using real student data.</Text>
</ScrollView></SafeAreaView>}
const s=StyleSheet.create({safe:{flex:1,backgroundColor:'#f5f7fb'},wrap:{padding:22,paddingTop:35},kicker:{fontSize:10,letterSpacing:2,color:'#657bd7',fontWeight:'800'},title:{fontSize:29,fontWeight:'800',color:'#172033',marginTop:12},sub:{color:'#7f8ba0',marginTop:5},banner:{backgroundColor:'#182746',padding:20,borderRadius:16,marginTop:25,marginBottom:25},bannerTitle:{color:'white',fontSize:18,fontWeight:'800',marginBottom:8},desc:{color:'#8290a7',lineHeight:19,fontSize:12},heading:{fontSize:17,fontWeight:'800',color:'#172033',marginBottom:12},tile:{backgroundColor:'white',padding:17,borderRadius:13,borderWidth:1,borderColor:'#e8edf4',marginBottom:10},tileTitle:{fontSize:14,fontWeight:'700',color:'#26334a',marginBottom:5},foot:{fontSize:10,color:'#9aa4b5',textAlign:'center',marginTop:18,marginBottom:25}});
