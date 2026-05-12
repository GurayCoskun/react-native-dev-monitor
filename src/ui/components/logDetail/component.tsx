import { View, Text, ScrollView, StyleSheet, Share } from 'react-native';
import type { LogDetailPropsType } from './types';
import { Button } from '../button/component';
import {
  buildCurlCommand,
  formatDuration,
  getQueryParams,
  stringifyValue,
} from '../../../core';

export const LogDetail = (props: LogDetailPropsType) => {
  const { log, onPressBack } = props;

  const titleForLog = () => {
    const url = String(log.url ?? '');
    try {
      const parsed = new URL(url);
      return parsed.pathname ? parsed.pathname : url;
    } catch {
      return url;
    }
  };

  const shareFullRequest = () => {
    Share.share({
      message: stringifyValue(log),
    });
  };

  const shareFullRequestCurl = () => {
    Share.share({
      message: buildCurlCommand(log),
    });
  };

  const shareQuery = () => {
    Share.share({
      message: stringifyValue(getQueryParams(log.url!)),
    });
  };

  const shareRequestHeaders = () => {
    Share.share({
      message: stringifyValue(log.requestHeaders),
    });
  };

  const shareRequestBody = () => {
    Share.share({
      message: stringifyValue(log.requestBody),
    });
  };

  const shareResponseBody = () => {
    Share.share({
      message: stringifyValue(log.responseBody),
    });
  };

  return (
    <View style={styles.detailsRoot}>
      <View style={styles.detailsHeader}>
        <Button title="Back" onPress={onPressBack} />
        <Text style={styles.detailsTitle} numberOfLines={1}>
          {titleForLog()}
        </Text>
        <View style={styles.headerButtonSpacer} />
      </View>
      <ScrollView contentContainerStyle={styles.detailsContent}>
        <View style={styles.section}>
          <Text style={styles.detailsTitle} numberOfLines={1}>
            Request Information
          </Text>
          <Text style={styles.detailsLabel}>URL</Text>
          <Text style={styles.detailsValue} selectable>
            {String(log.url ?? '')}
          </Text>
          <View style={styles.detailsRow}>
            <View style={styles.detailsRowItem}>
              <Text style={styles.detailsLabel}>Method</Text>
              <Text style={styles.detailsValue}>
                {String(log.method ?? '')}
              </Text>
            </View>
            <View style={styles.detailsRowItem}>
              <Text style={styles.detailsLabel}>Status</Text>
              <Text style={styles.detailsValue}>{log.status ?? 'Pending'}</Text>
            </View>
            <View style={styles.detailsRowItem}>
              <Text style={styles.detailsLabel}>Time</Text>
              <Text style={styles.detailsValue}>{formatDuration(log)}</Text>
            </View>
          </View>
          <Button
            title="Share Full Request"
            onPress={shareFullRequest}
            style={styles.wrapper}
          />
          <Button
            title="Share Full Request (as cURL)"
            onPress={shareFullRequestCurl}
            style={styles.wrapper}
          />
        </View>
        <View style={styles.section}>
          <View style={styles.row}>
            <Text style={styles.detailsLabel}>Request Query</Text>
            <Button title="Share Request Query" onPress={shareQuery} />
          </View>
          <Text style={styles.detailsValue} selectable>
            {stringifyValue(getQueryParams(log.url!))}
          </Text>
        </View>
        <View style={styles.section}>
          <View style={styles.row}>
            <Text style={styles.detailsLabel}>Request Headers</Text>
            <Button
              title="Share Request Headers"
              onPress={shareRequestHeaders}
            />
          </View>
          <Text style={styles.detailsValue} selectable>
            {stringifyValue(log.requestHeaders)}
          </Text>
        </View>
        <View style={styles.section}>
          <View style={styles.row}>
            <Text style={styles.detailsLabel}>Request Body</Text>
            <Button title="Share Request Body" onPress={shareRequestBody} />
          </View>
          <Text style={styles.detailsValue} selectable>
            {stringifyValue(log.requestBody)}
          </Text>
        </View>
        <View style={styles.section}>
          <View style={styles.row}>
            <Text style={styles.detailsLabel}>Response Body</Text>
            <Button title="Share Response Body" onPress={shareResponseBody} />
          </View>
          <Text style={styles.detailsValue} selectable>
            {stringifyValue(log.responseBody)}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(255,255,255,0.12)',
    paddingVertical: 12,
  },
  headerButtonSpacer: {
    width: 56,
  },
  detailsRoot: {
    flex: 1,
  },
  detailsHeader: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(255,255,255,0.12)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  detailsTitle: {
    color: '#fff',
    fontWeight: '800',
    flex: 1,
  },
  detailsContent: {
    paddingHorizontal: 14,
  },
  detailsLabel: {
    color: '#93C5FD',
    fontWeight: '900',
    marginTop: 6,
  },
  detailsValue: {
    color: '#E5E7EB',
    marginTop: 6,
  },
  detailsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 6,
  },
  detailsRowItem: {
    flex: 1,
  },
  wrapper: {
    marginTop: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
