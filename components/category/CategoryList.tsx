import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TVFocusGuideView,
} from 'react-native';
import { Content, CategoryData } from '@/components/category/data';

import CategoryCard from './CategoryCard';

interface CategoryListProps {
  item: CategoryData;
  rowIndex: number;
  focusHandler: (index: number, rowIndex: number) => void;
  isRowFocused: boolean;
}

export const CategoryList: React.FC<CategoryListProps> = ({
  item,
  rowIndex,
  focusHandler,
  isRowFocused,
}: CategoryListProps) => {
  const renderCard = ({ item, index }: { item: Content; index: number }) => (
    <CategoryCard
      rowIndex={rowIndex}
      data={item}
      index={index}
      focusHandler={(index) => focusHandler(index, rowIndex)}
    />
  );

  return (
    <TVFocusGuideView
      autoFocus
      style={isRowFocused ? styles.focusedRow : styles.row}
    >
      <Text style={styles.rowTitle}>{item.categoryTitle}</Text>
      <FlatList
        data={item.list}
        keyExtractor={(_, idx) => `card-${rowIndex}-${idx}`}
        horizontal
        renderItem={renderCard}
        contentContainerStyle={{
          justifyContent: 'center',
          alignItems: 'center',
        }}
        showsHorizontalScrollIndicator={false}
        initialNumToRender={5}
        maxToRenderPerBatch={10}
        windowSize={5}
        ListHeaderComponent={<View style={{ width: 100 }} />}
        ListFooterComponent={<View style={{ width: 60 }} />}
      />
    </TVFocusGuideView>
  );
};

CategoryList.displayName = 'CategoryList';

const styles = StyleSheet.create({
  row: {
    height: 500,
    opacity: 0.3,
    marginVertical: 10,
    paddingHorizontal: 10,
    justifyContent: 'center',
  },
  focusedRow: {
    height: 500,
    opacity: 1.0,
    marginVertical: 10,
    paddingHorizontal: 10,
    justifyContent: 'center',
    shadowColor: 'black',
    shadowOffset: {
      width: 10,
      height: 10,
    },
    shadowOpacity: 10,
    shadowRadius: 7,
    elevation: 20,
  },
  rowTitle: {
    fontSize: 30,
    marginBottom: 20,
    paddingLeft: 100,
    color: 'white',
    justifyContent: 'center',
  },
});
