import React, { useState } from 'react';
import { Image, StyleSheet, View, ImageBackground, Text, TouchableOpacity, Modal, Linking, Platform } from 'react-native';
import { Link } from 'expo-router';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

const animals = [
  { id: 'lion1', name: 'Lion', unlocked: true, position: [0, 0] },
  { id: 'elephant', name: 'Elephant', unlocked: true, position: [0, 80] },
  { id: 'red-panda', name: 'Red Panda', unlocked: true, position: [0, 160] },
  { id: 'unicorn', name: 'Unicorn', unlocked: true, position: [0, 240] },
  { id: 'lion2', name: 'Lion', unlocked: false, position: [80, 0] },
  { id: 'koala', name: 'Koala', unlocked: false, position: [80, 80] },
  { id: 'zebra1', name: 'Zebra', unlocked: false, position: [80, 160] },
  { id: 'zebra2', name: 'Zebra', unlocked: false, position: [80, 240] },
];

function Sprite({ position }: { position: [number, number] }) {
    return (
        <View style={{...styles.sprite, left: -position[0], top: -position[1]}}>
            <Image source={require('@/assets/sprites/sprites.png')} style={styles.spritesheet} />
        </View>
    )
}

function Animal({ animal, onPress }: { animal: typeof animals[0], onPress: () => void }) {
    const content = (
        <View style={styles.animalContainer}>
          <ImageBackground source={require('@/assets/sprites/frame.png')} style={styles.frame}>
            <Sprite position={animal.position} />
            {!animal.unlocked && <View style={styles.lockedOverlay} />}
          </ImageBackground>
        </View>
    );

  if (animal.unlocked) {
    return (
        <Link href={{ pathname: "/animal/[id]", params: { id: animal.id } }} asChild>
            <TouchableOpacity>
                {content}
            </TouchableOpacity>
        </Link>
    );
  }

  return (
      <TouchableOpacity onPress={onPress}>
          {content}
      </TouchableOpacity>
  );
}

function UnlockModal({ visible, onClose }: { visible: boolean, onClose: () => void }) {
    const handleBuyNow = () => {
        const url = Platform.select({
            ios: 'itms-apps://apps.apple.com/app/your-app-id', // Replace with your App Store URL
            android: 'market://details?id=com.yourapp.package', // Replace with your Play Store URL
        });
        if (url) {
            Linking.openURL(url).catch(err => console.error('An error occurred', err));
        }
    };

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}>
            <View style={styles.modalContainer}>
                <View style={styles.modalContent}>
                    <Image source={require('@/assets/sprites/key.png')} style={styles.keyImage} />
                    <Text style={styles.modalTitle}>Unlock this animal!</Text>
                    <Text style={styles.modalText}>Get all 14 animals and special surprises!</Text>
                    <TouchableOpacity style={styles.buyButton} onPress={handleBuyNow}>
                        <Text style={styles.buyButtonText}>Buy Now!</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={onClose}>
                        <Text style={styles.unlockText}>Unlock Full Pack!</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    )
}

export default function HomeScreen() {
  const [currentPage, setCurrentPage] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);
  const pages = [animals.slice(0, 8), animals.slice(8)];

  const handleNextPage = () => {
      setCurrentPage(prev => (prev + 1) % pages.length);
  }

  const handlePrevPage = () => {
      setCurrentPage(prev => (prev - 1 + pages.length) % pages.length);
  }

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('@/assets/sprites/book.png')}
        style={styles.bookBackground}
        resizeMode="stretch">
        <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.pageContainer}>
            <View style={styles.header}>
                <Text style={styles.title}>ANIMAL BOX ADVENTURE</Text>
            </View>
            <View style={styles.leftPage}>
              <View style={styles.shelf}>
                  {pages[currentPage].slice(0, 2).map(animal => <Animal key={animal.id} animal={animal} onPress={() => setModalVisible(true)} />)}
              </View>
              <View style={styles.shelf}>
                  {pages[currentPage].slice(4, 6).map(animal => <Animal key={animal.id} animal={animal} onPress={() => setModalVisible(true)} />)}
              </View>
            </View>
            <View style={styles.rightPage}>
              <View style={styles.shelf}>
                  {pages[currentPage].slice(2, 4).map(animal => <Animal key={animal.id} animal={animal} onPress={() => setModalVisible(true)} />)}
              </View>
               <View style={styles.shelf}>
                  {pages[currentPage].slice(6, 8).map(animal => <Animal key={animal.id} animal={animal} onPress={() => setModalVisible(true)} />)}
              </View>
              <Image source={require('@/assets/sprites/badge.png')} style={styles.badge}/>
            </View>
        </Animated.View>
      </ImageBackground>
      <View style={styles.navigationContainer}>
            <TouchableOpacity onPress={handlePrevPage}>
                <Image source={require('@/assets/sprites/arrow-left.png')} style={styles.navArrow} />
            </TouchableOpacity>
            <Text style={styles.pageNumber}>{currentPage + 1} / {pages.length}</Text>
            <TouchableOpacity onPress={handleNextPage}>
                <Image source={require('@/assets/sprites/arrow-right.png')} style={styles.navArrow} />
            </TouchableOpacity>
            <Link href="/help" asChild>
                <TouchableOpacity>
                    <Image source={require('@/assets/sprites/help-icon.png')} style={styles.navArrow} />
                </TouchableOpacity>
            </Link>
      </View>
      <UnlockModal visible={modalVisible} onClose={() => setModalVisible(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#A1CEDC',
  },
  bookBackground: {
    flex: 1,
    marginTop: 50,
    marginBottom: 20
  },
  pageContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  leftPage: {
    flex: 1,
    padding: 10,
  },
  rightPage: {
    flex: 1,
    padding: 10,
  },
  header: {
    position: 'absolute',
    top: -40,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#5C3A21',
    textShadowColor: 'white',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  shelf: {
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 5,
  },
  animalContainer: {
    width: 100,
    height: 100,
  },
  frame: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  spritesheet: {
      width: 320, // width of the spritesheet
      height: 320, // height of the spritesheet
  },
  sprite: {
      position: 'absolute',
  },
  lockedOverlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0,0,0,0.5)',
  },
  badge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },
  navigationContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 10,
  },
  navArrow: {
      width: 50,
      height: 50,
      marginHorizontal: 10,
  },
  pageNumber: {
      fontSize: 20,
      fontWeight: 'bold',
      marginHorizontal: 20,
      color: '#5C3A21',
  },
  modalContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
      backgroundColor: 'white',
      borderRadius: 20,
      padding: 35,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5
  },
  keyImage: {
      width: 80,
      height: 80,
      resizeMode: 'contain',
      marginBottom: 15,
  },
  modalTitle: {
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 10,
  },
  modalText: {
      marginBottom: 15,
      textAlign: 'center',
  },
  buyButton: {
      backgroundColor: '#FFC107',
      borderRadius: 20,
      paddingVertical: 10,
      paddingHorizontal: 20,
      marginBottom: 10,
  },
  buyButtonText: {
      color: 'white',
      fontWeight: 'bold',
  },
  unlockText: {
      color: '#2196F3',
  },
});