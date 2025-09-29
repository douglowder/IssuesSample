import {
  FlatList,
  View,
  Text,
  StyleSheet,
  TVFocusGuideView,
} from 'react-native';
import React, { useState, useRef, useCallback } from 'react';

import { CategoryData, Data } from '@/components/category/data';

import { CategoryList } from '@/components/category/CategoryList';
import { useFocusEffect } from 'expo-router';
const DISPLAY_NAME = 'CATEGORY LIST';

export default function FlatListofFlatListScreen() {
  const genreRef = useRef<FlatList<any>>(null);

  const [focusedRowIndex, setFocusedRowIndex] = useState<number>(0);
  const [screenFocused, setScreenFocused] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setScreenFocused(true);
      return () => {
        setScreenFocused(false);
      };
    }, []),
  );

  const handleFocus = (index: number, rowIndex: number) => {
    console.log('focused index: ', index, 'row index: ', rowIndex);
    setFocusedRowIndex(rowIndex);
  };

  const renderItem = useCallback(
    ({ item, index }: { item: CategoryData; index: number }) => (
      <CategoryList
        item={item}
        rowIndex={index}
        focusHandler={handleFocus}
        isRowFocused={focusedRowIndex === index}
      />
    ),
    [focusedRowIndex],
  );

  if (!screenFocused) {
    return null;
  }

  return (
    <View style={styles.container}>
      {Data && Data?.length > 0 ? (
        <TVFocusGuideView>
          <FlatList
            ref={genreRef}
            data={Data}
            ListHeaderComponent={() => (
              <View style={styles.headerContainer}>
                <Text style={styles.headerText}>{DISPLAY_NAME}</Text>
              </View>
            )}
            keyExtractor={(_, index) => `genre-${index}`}
            renderItem={renderItem}
            initialNumToRender={20}
            maxToRenderPerBatch={20}
            windowSize={20}
            removeClippedSubviews={false}
          />
        </TVFocusGuideView>
      ) : (
        <View style={styles.blank} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#252E33',
    color: 'black',
  },
  blank: {
    width: '100%',
    height: '100%',
  },
  headerContainer: {
    paddingTop: 30,
    paddingBottom: 100,
    paddingRight: 50,
    flexDirection: 'row',
  },
  headerText: {
    fontSize: 80,
    color: 'white',
  },
});
