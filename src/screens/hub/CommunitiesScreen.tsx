import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useColors, useStyles, radius, spacing, font, categories, CategoryKey } from '../../theme';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useStore, dateKey } from '../../store';
import { Sheet } from '../../components/Sheet';
import { Field, ChipSelect } from '../../components/Field';
import { useT, categoryLabel } from '../../i18n';
import { useLang } from '../../settings';

export function CommunitiesScreen({ navigation }: any) {
  const colors = useColors();
  const t = useT();
  const lang = useLang();
  const communities = useStore((s) => s.communities);
  const join = useStore((s) => s.joinCommunity);
  const leave = useStore((s) => s.leaveCommunity);
  const post = useStore((s) => s.postToCommunity);
  const pushEvent = useStore((s) => s.pushCommunityEvent);

  const [openId, setOpenId] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [eventOpen, setEventOpen] = useState(false);
  const [eTitle, setETitle] = useState('');
  const [eStart, setEStart] = useState('19:00');
  const [eEnd, setEEnd] = useState('20:00');
  const [eCat, setECat] = useState<CategoryKey>('rest');

  const openComm = communities.find((c) => c.id === openId);

  const submitEvent = () => {
    if (!openComm || !eTitle.trim()) return;
    pushEvent(openComm.id, { title: eTitle.trim(), start: eStart, end: eEnd, category: eCat }, dateKey(new Date()));
    setETitle(''); setEventOpen(false);
  };

  const styles = useStyles((c) => ({
    root: { flex: 1, backgroundColor: c.bg },
    card: { backgroundColor: c.card, borderRadius: radius.lg, padding: spacing.md, marginHorizontal: spacing.md, marginBottom: spacing.sm },
    head: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: spacing.md },
    emoji: { fontSize: 32 },
    name: { color: c.text, fontSize: 16, fontWeight: '700' as const },
    adminBadge: {
      fontSize: 10, color: c.textOnAccent, backgroundColor: c.lime,
      paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, fontWeight: '700' as const,
      overflow: 'hidden' as const,
    },
    desc: { color: c.textMuted, fontSize: 12, marginTop: 2 },
    joinBtn: { paddingHorizontal: 14, paddingVertical: 8, backgroundColor: c.lime, borderRadius: radius.pill },
    joinedBtn: { backgroundColor: c.bgElevated },
    joinText: { color: c.textOnAccent, fontWeight: '700' as const, fontSize: 12 },
    joinedText: { color: c.text },
    section: { ...font.h2, color: c.text, fontSize: 14, marginBottom: spacing.sm, marginTop: spacing.sm },
    eventCard: { backgroundColor: c.card, borderRadius: radius.md, padding: spacing.sm, borderLeftWidth: 3, marginBottom: 6 },
    eventTime: { color: c.textMuted, fontSize: 11 },
    eventTitle: { color: c.text, fontSize: 14, fontWeight: '600' as const, marginTop: 2 },
    adminBtn: {
      flexDirection: 'row' as const, alignItems: 'center' as const, gap: 8,
      backgroundColor: c.bgElevated, borderRadius: radius.md, padding: spacing.md, marginBottom: spacing.md,
    },
    adminBtnText: { color: c.lime, fontWeight: '600' as const, fontSize: 13 },
    composer: { flexDirection: 'row' as const, gap: 8, marginBottom: spacing.sm },
    composerInput: {
      flex: 1, backgroundColor: c.card, borderRadius: radius.md,
      padding: 10, color: c.text, fontSize: 14, minHeight: 44,
    },
    send: { width: 44, height: 44, borderRadius: 22, backgroundColor: c.lime, alignItems: 'center' as const, justifyContent: 'center' as const },
    post: { backgroundColor: c.card, borderRadius: radius.md, padding: spacing.sm, marginBottom: 6 },
    postHead: { flexDirection: 'row' as const, justifyContent: 'space-between' as const, marginBottom: 4 },
    postAuthor: { color: c.lime, fontWeight: '600' as const, fontSize: 13 },
    postTime: { color: c.textMuted, fontSize: 11 },
    postText: { color: c.text, fontSize: 13, lineHeight: 18 },
  }));

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        <ScreenHeader title={t('communities')} subtitle={t('communitiesSub')} onBack={() => navigation.goBack()} />

        {communities.map((cm) => (
          <TouchableOpacity key={cm.id} style={styles.card} onPress={() => setOpenId(cm.id)}>
            <View style={styles.head}>
              <Text style={styles.emoji}>{cm.emoji}</Text>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Text style={styles.name}>{cm.name}</Text>
                  {cm.isAdmin && <Text style={styles.adminBadge}>admin</Text>}
                </View>
                <Text style={styles.desc}>{cm.description}</Text>
              </View>
              <TouchableOpacity
                style={[styles.joinBtn, cm.joined && styles.joinedBtn]}
                onPress={() => (cm.joined ? leave(cm.id) : join(cm.id))}
              >
                <Text style={[styles.joinText, cm.joined && styles.joinedText]}>
                  {cm.joined ? t('joined') : t('join')}
                </Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Sheet visible={!!openComm} onClose={() => setOpenId(null)} title={openComm ? `${openComm.emoji} ${openComm.name}` : ''}>
        {openComm && (
          <ScrollView style={{ maxHeight: 480 }}>
            {openComm.events.length > 0 && (
              <View style={{ marginBottom: spacing.md }}>
                <Text style={styles.section}>{t('events')}</Text>
                {openComm.events.map((e, i) => {
                  const cat = categories[e.category];
                  return (
                    <View key={i} style={[styles.eventCard, { borderLeftColor: cat.color }]}>
                      <Text style={styles.eventTime}>{e.start}–{e.end} · {e.date}</Text>
                      <Text style={styles.eventTitle}>{e.title}</Text>
                    </View>
                  );
                })}
              </View>
            )}

            {openComm.isAdmin && (
              <TouchableOpacity style={styles.adminBtn} onPress={() => setEventOpen(true)}>
                <Ionicons name="add-circle" size={18} color={colors.lime} />
                <Text style={styles.adminBtnText}>{t('createCommunityEvent')}</Text>
              </TouchableOpacity>
            )}

            <Text style={styles.section}>{t('feed')}</Text>
            {openComm.joined && (
              <View style={styles.composer}>
                <TextInput
                  value={text}
                  onChangeText={setText}
                  placeholder={t('shareSomething')}
                  placeholderTextColor={colors.textMuted}
                  style={styles.composerInput}
                  multiline
                />
                <TouchableOpacity
                  disabled={!text.trim()}
                  onPress={() => { post(openComm.id, text.trim()); setText(''); }}
                  style={[styles.send, !text.trim() && { opacity: 0.4 }]}
                >
                  <Ionicons name="send" size={16} color={colors.textOnAccent} />
                </TouchableOpacity>
              </View>
            )}
            {openComm.posts.map((p) => (
              <View key={p.id} style={styles.post}>
                <View style={styles.postHead}>
                  <Text style={styles.postAuthor}>{p.author}</Text>
                  <Text style={styles.postTime}>{relTime(p.ts, lang)}</Text>
                </View>
                <Text style={styles.postText}>{p.text}</Text>
              </View>
            ))}
          </ScrollView>
        )}
      </Sheet>

      <Sheet visible={eventOpen} onClose={() => setEventOpen(false)} title={t('newEvent')} onSubmit={submitEvent} submitDisabled={!eTitle.trim()} submitLabel={t('publish')}>
        <Field label={t('eventTitle')} value={eTitle} onChangeText={setETitle} autoFocus />
        <Field label={t('evStart')} value={eStart} onChangeText={setEStart} />
        <Field label={t('evEnd')} value={eEnd} onChangeText={setEEnd} />
        <ChipSelect<CategoryKey>
          label={t('category')}
          value={eCat}
          options={Object.keys(categories) as CategoryKey[]}
          onChange={setECat}
          renderLabel={(v) => categoryLabel(v, lang)}
          colorOf={(v) => categories[v].color}
        />
      </Sheet>
    </SafeAreaView>
  );
}

function relTime(ts: number, lang: 'ru' | 'en') {
  const diff = Date.now() - ts;
  const min = Math.floor(diff / 60000);
  const lbl = lang === 'ru' ? { now: 'только что', m: 'мин', h: 'ч', d: 'д' } : { now: 'just now', m: 'm', h: 'h', d: 'd' };
  if (min < 1) return lbl.now;
  if (min < 60) return `${min} ${lbl.m}`;
  const h = Math.floor(min / 60);
  if (h < 24) return `${h} ${lbl.h}`;
  return `${Math.floor(h / 24)} ${lbl.d}`;
}
