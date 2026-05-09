import {
  BackHandler,
  Modal,
  StyleSheet,
  Text,
  View,
  Animated,
  PanResponder,
  Dimensions,
} from 'react-native';
import { Button } from './components/button/component';
import { LogDetail } from './components/logDetail/component';
import { LogList } from './components/logList/component';
import { useDevMonitorLogs } from './utils/hooks';
import { useEffect, useState, useRef } from 'react';

type DevMonitorOverlayProps = {
  mode?: 'fullscreen' | 'mini';
};

export const DevMonitorOverlay = (props: DevMonitorOverlayProps) => {
  const { mode = 'fullscreen' } = props;

  const { logs, clearLogs, selectedLog, setSelectedLog } = useDevMonitorLogs();

  const [open, setOpen] = useState(mode === 'fullscreen');

  const pan = useRef(new Animated.ValueXY()).current;
  const panOffset = useRef({ x: 0, y: 0 }).current;
  const { width, height } = Dimensions.get('window');

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return Math.abs(gestureState.dx) > 5 || Math.abs(gestureState.dy) > 5;
      },
      onPanResponderGrant: () => {
        pan.setOffset({
          x: panOffset.x,
          y: panOffset.y,
        });
        pan.setValue({ x: 0, y: 0 });
      },
      onPanResponderMove: (_, gestureState) => {
        let nextX = gestureState.dx;
        let nextY = gestureState.dy;

        const totalX = panOffset.x + nextX;
        const totalY = panOffset.y + nextY;

        // Define boundaries considering fab size and safe areas loosely
        const minX = -width + 120;
        const maxX = 16;
        const minY = -height + 120;
        const maxY = 0;

        if (totalX < minX) nextX = minX - panOffset.x;
        if (totalX > maxX) nextX = maxX - panOffset.x;
        if (totalY < minY) nextY = minY - panOffset.y;
        if (totalY > maxY) nextY = maxY - panOffset.y;

        pan.setValue({ x: nextX, y: nextY });
      },
      onPanResponderRelease: () => {
        pan.flattenOffset();
        panOffset.x = (pan.x as any)._value;
        panOffset.y = (pan.y as any)._value;
      },
    })
  ).current;

  useEffect(() => {
    const onBack = () => {
      if (selectedLog) {
        setSelectedLog(undefined);
        return true;
      }

      return false;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      onBack
    );

    return () => backHandler.remove();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLog]);

  if (!__DEV__) return null;

  const content = (
    <View style={styles.modalRoot}>
      <View style={styles.modalHeader}>
        {mode === 'mini' ? (
          <Button title="Close" onPress={() => setOpen(false)} />
        ) : null}
        <Text style={styles.headerTitle}>Network Logs</Text>
        <Button
          title="Clear"
          variant="danger"
          onPress={() => {
            setSelectedLog(undefined);
            clearLogs();
          }}
        />
      </View>

      {selectedLog ? (
        <LogDetail
          onPressBack={() => setSelectedLog(undefined)}
          log={selectedLog}
        />
      ) : (
        <LogList logs={logs} onPressItem={(item) => setSelectedLog(item)} />
      )}
    </View>
  );

  return (
    <>
      {mode === 'mini' ? (
        <Animated.View
          style={[
            styles.fabContainer,
            { transform: [{ translateX: pan.x }, { translateY: pan.y }] },
          ]}
          {...panResponder.panHandlers}
        >
          <Button
            variant="fab"
            title={`Logs ${logs.length}`}
            onPress={() => setOpen(true)}
          />
        </Animated.View>
      ) : null}
      {mode === 'mini' ? (
        <Modal
          visible={open}
          animationType="slide"
          presentationStyle="pageSheet"
          onRequestClose={() => setOpen(false)}
        >
          {content}
        </Modal>
      ) : (
        content
      )}
    </>
  );
};

const styles = StyleSheet.create({
  fabContainer: {
    position: 'absolute',
    right: 16,
    bottom: 24,
    zIndex: 9999,
  },
  modalRoot: {
    flex: 1,
    backgroundColor: '#0B1220',
    paddingTop: 12,
  },
  modalHeader: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(255,255,255,0.12)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 16,
  },
});
