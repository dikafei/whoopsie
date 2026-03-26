/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { ScrollView, Text, StatusBar, StyleSheet, useColorScheme, View, Image, Pressable, useWindowDimensions, PixelRatio, TouchableOpacity  } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,/* Buat supaya bottom navigator ga overlap sama iphone navigation */
} from 'react-native-safe-area-context';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createBottomTabNavigator, useBottomTabBarHeight  } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LinearGradient } from 'react-native-linear-gradient';

import IconHome from './assets/img/bottomnav/home.svg';
import IconInventory from './assets/img/bottomnav/inventory.svg';
import IconAudit from './assets/img/bottomnav/audit.svg';
import IconSettings from './assets/img/bottomnav/settings.svg';
import IconArrowLeft from './assets/img/arrow-left.svg';
import IconArrowRight from './assets/img/arrow-right.svg';
import IconPurpleArrowRight from './assets/img/purple-arrow-right.svg';
import IconRefresh from './assets/img/refresh.svg';
import IconSearch from './assets/img/search.svg';
import IconPlus from './assets/img/plus.svg';
import IconTrash from './assets/img/trash.svg';
import ImageSofa from './assets/img/sofa.jpg';
import ImageSofa2 from './assets/img/sofa2.jpg';

const headingColor     = '#222222';
const primaryColor     = '#873EFF';
const whiteColor       = '#FFFFFF';
const blackColor       = '#000000';
const grayColor        = '#888888';
const outlineColor     = '#CCCCCC';
const foregroundColor  = '#333333';
const backgroundColor  = '#F5F5F6';
const completeColor    = '#00C368';
const notStartedColor  = '#EB8A1B';
const lightBorderColor = '#f0f0f0';

import { typography } from './src/typography.js';
const fontSizeHeading = 20;
const fontSizeBody = 14;
const fontSizeSmall = 12;
const fontSizeTiny = 8;
const fontSizeStatus = 7;


// General Functions
function BackButton() {
  const navigation = useNavigation();

  return (
    <TouchableOpacity onPress={() => {
      if (navigation.canGoBack()) {
        navigation.goBack();
      } else {
        navigation.navigate('Home'); 
      }
    }}>
      <View style={styles.backButton}>
        <IconArrowLeft width="8" height="10" color={headingColor} />
      </View>
    </TouchableOpacity>
  );
}

function SearchButton({ styleType = 'default' }) {
  const navigation = useNavigation();

  const searchButtonStyles = [    
    //styleType === 'borderless' && styles.searchButtonBorderless 
    styleType === 'default' ? styles.searchButton : styles.searchButtonBorderless, 
  ];

  return (
    <TouchableOpacity onPress={() => {}}>
      <View style={searchButtonStyles}>
        <IconSearch width="12" height="12" color={headingColor} />
      </View>
    </TouchableOpacity>
  );
}

// Screens
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="HomeMain" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="InventoryRoute" component={InventoryScreen} options={{ title: 'Inventory', headerShown: false }} />      
    </Stack.Navigator>
  );
}

function AuditStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="AuditRoute" component={AuditScreen} options={{ headerShown: false }} />
      <Stack.Screen name="AuditDetailRoute" component={AuditDetailScreen} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
}

function HomeScreen() {
  const { width, height } = useWindowDimensions();
  const pixelRatio = PixelRatio.get();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      contentContainerStyle={{
        paddingBottom: 80 + insets.bottom,
        flexGrow: 1
      }}
    >
      <View style={styles.tabContent}>
        {/*
        <Text style={styles.tabContentText}>Home Screen</Text>
        <Text>Width: {width}</Text>
        <Text>Height: {height}</Text>
        <Text>Pixel Ratio: {pixelRatio}</Text>
        */}
        <View style={styles.welcomeHeader}>
          <Text style={[typography.headingBold, styles.whiteColor]}>Hi, Endru!</Text>
        </View>

        <View style={styles.auditHistoryWrapper}>
          <Text style={[typography.bodyBold, styles.sectionTitle]}>Audit History</Text>

          <View style={styles.auditHistoryList}>
          
            <Pressable onPress={() => navigation.navigate('Audit', {
                screen: 'AuditDetailRoute',
                params: { itemid: 3 },
              })} 
              style={styles.auditHistoryButton}
            >    
              <View style={styles.auditHistoryButtonDescriptionWrapper}>
                <Text style={[typography.small, styles.foregroundColor]}>Audit Title #3</Text>
                <Text style={[typography.tiny, styles.grayColor]}>2/10/2026 at 4:18 PM</Text>
              </View>
              <View style={styles.auditHistoryButtonStatusWrapper}>
                <Text style={[styles.statusComplete, styles.status, typography.status, styles.whiteColor]}>Completed</Text>
              </View>
              <View style={styles.auditHistoryButtonActionWrapper}>
                <IconArrowRight width="5" height="8" color={headingColor} />
              </View>
            </Pressable>      

            <Pressable onPress={() => navigation.navigate('Audit', {
                screen: 'AuditDetailRoute',
                params: { itemid: 2 },
              })} 
              style={styles.auditHistoryButton}
            > 
              <View style={styles.auditHistoryButtonDescriptionWrapper}>
                <Text style={[typography.small, styles.foregroundColor]}>Audit Title #2</Text>
                <Text style={[typography.tiny, styles.grayColor]}>2/10/2026 at 4:18 PM</Text>
              </View>
              <View style={styles.auditHistoryButtonStatusWrapper}>
                <Text style={[styles.statusNotStarted, styles.status, typography.status, styles.whiteColor]}>Not Started</Text>
              </View>
              <View style={styles.auditHistoryButtonActionWrapper}>
                <IconArrowRight width="5" height="8" color={headingColor} />
              </View>
            </Pressable>  

          </View>
        </View>

        <View style={styles.recentProductInventoryWrapper}>
          <Text style={[typography.bodyBold, styles.sectionTitle]}>Recent Product Inventory</Text>

          <View style={styles.recentProductInventoryList}>

            <Pressable onPress={() => navigation.navigate( 'InventoryRoute', {itemid: 1} )} style={styles.recentProductInventoryButton}>    
              <View style={styles.recentProductInventoryImgWrapper}>                                 
                <Image source={ImageSofa} style={styles.recentProductInventoryImg} />
              </View>
              <View style={styles.recentProductInventoryDescriptionWrapper}>
                <Text style={[typography.small, styles.foregroundColor]}>Pod Skirt (Unfilled) Inventory - XXL</Text>
                <Text style={[typography.tiny, styles.grayColor]}>SKU: Pod-Skirt-XXL-Unfilled-Inventory</Text>
                <View style={styles.recentProductInventoryDataWrapper}>
                  <View style={styles.onHoldWrapper}>
                    <View style={styles.recentProductInventoryDataInputWrapper}>
                      <Text style={[typography.small, styles.grayColor, styles.recentProductInventoryDataInput]}>20</Text>
                    </View>
                    <Text style={[typography.tiny, styles.foregroundColor, styles.recentProductInventoryDataCaption]}>On Hold</Text>
                  </View>
                  <IconPurpleArrowRight width="16" height="8" color={primaryColor} style={styles.onHoldArrow} />
                  <View style={styles.onHoldWrapper}>
                    <View style={styles.recentProductInventoryDataInputWrapper}>
                      <Text style={[typography.small, styles.grayColor, styles.recentProductInventoryDataInput]}>35</Text>
                    </View>
                    <Text style={[typography.tiny, styles.foregroundColor, styles.recentProductInventoryDataCaption]}>Processing</Text>
                  </View>
                </View>
              </View>
            </Pressable>  

            <Pressable onPress={() => navigation.navigate( 'InventoryRoute', {itemid: 2} )} style={styles.recentProductInventoryButton}>    
              <View style={styles.recentProductInventoryImgWrapper}>                                 
                <Image source={ImageSofa} style={styles.recentProductInventoryImg} />
              </View>
              <View style={styles.recentProductInventoryDescriptionWrapper}>
                <Text style={[typography.small, styles.foregroundColor]}>Pod Skirt (Unfilled) Inventory - XXL</Text>
                <Text style={[typography.tiny, styles.grayColor]}>SKU: Pod-Skirt-XXL-Unfilled-Inventory</Text>
                <View style={styles.recentProductInventoryDataWrapper}>
                  <View style={styles.onHoldWrapper}>
                    <View style={styles.recentProductInventoryDataInputWrapper}>
                      <Text style={[typography.small, styles.grayColor, styles.recentProductInventoryDataInput]}>20</Text>
                    </View>
                    <Text style={[typography.tiny, styles.foregroundColor, styles.recentProductInventoryDataCaption]}>On Hold</Text>
                  </View>
                  <IconPurpleArrowRight width="16" height="8" color={primaryColor} style={styles.onHoldArrow} />
                  <View style={styles.onHoldWrapper}>
                    <View style={styles.recentProductInventoryDataInputWrapper}>
                      <Text style={[typography.small, styles.grayColor, styles.recentProductInventoryDataInput]}>35</Text>
                    </View>
                    <Text style={[typography.tiny, styles.foregroundColor, styles.recentProductInventoryDataCaption]}>Processing</Text>
                  </View>
                </View>
              </View>
            </Pressable>             

          </View>
        </View>
      </View>
    </ScrollView>
  );
}

function InventoryScreen({ navigation, route }) {
  const { itemid } = route.params ?? {};

  const insets = useSafeAreaInsets();
  const topBarHeight = 44;
  const statusBarHeight = 28;  

  const bottomNavHeight = useBottomTabBarHeight() + 60 + 16; // 60 = navbar's bottom margin

  return (
    <View style={styles.tabContent}>
      <ScrollView
        style={{
          paddingTop: insets.top,
        }}
        contentContainerStyle={{
          paddingTop: topBarHeight + 16,
          paddingBottom: statusBarHeight + insets.bottom,
          flexGrow: 1,
        }}
      >      
        {/*<Text>{itemid}</Text>*/}
        <View style={styles.generalScrollViewWrapper}>
          <Text style={[typography.headingBold, styles.screenTitle]}>Inventory</Text>
          <View style={styles.columnHeader}>
            <Text style={typography.tiny}>Product</Text>
            <Text style={typography.tiny}>Current Stock</Text>
          </View>
          <View style={styles.generalList}>

            <Pressable onPress={() => {}} style={styles.generalInventoryButton}>    
              <View style={styles.generalInventoryImgWrapper}>                                 
                <Image source={ImageSofa} style={styles.generalInventoryImg} />
              </View>
              <View style={styles.generalInventoryDescriptionWrapper}>
                <Text style={[typography.small, styles.foregroundColor]}>Pod Skirt (Unfilled) Inventory - XXL</Text>
                <Text style={[typography.tiny, styles.grayColor]}>SKU: Pod-Skirt-XXL-Unfilled-Inventory</Text>                
              </View>
              <View style={styles.generalDataInputWrapper}>
                <View style={styles.generalDataInput}>
                  <Text style={[typography.small, styles.grayColor, styles.recentProductInventoryDataInput]}>20</Text>
                </View>
              </View>
            </Pressable>  

            <Pressable onPress={() => {}} style={styles.generalInventoryButton}>    
              <View style={styles.generalInventoryImgWrapper}>                                 
                <Image source={ImageSofa2} style={styles.generalInventoryImg} />
              </View>
              <View style={styles.generalInventoryDescriptionWrapper}>
                <Text style={[typography.small, styles.foregroundColor]}>Pod Skirt (Unfilled) Inventory - XXL</Text>
                <Text style={[typography.tiny, styles.grayColor]}>SKU: Pod-Skirt-XXL-Unfilled-Inventory</Text>                
              </View>
              <View style={styles.generalDataInputWrapper}>
                <View style={styles.generalDataInput}>
                  <Text style={[typography.small, styles.grayColor, styles.recentProductInventoryDataInput]}>20</Text>
                </View>
              </View>
            </Pressable>  

          </View>
        </View> 
      </ScrollView>
      <View style={[styles.topBar, { top: insets.top }]}> 
        <View style={styles.topBarLeft}> 
          <BackButton />          
        </View>
        <View style={styles.topBarRight}> 
          <SearchButton />
        </View>
      </View>     
      <View style={[styles.statusBar, { bottom: bottomNavHeight }]}>
        <View style={styles.statusBarRefresh}>
          <IconRefresh width="12" height="12" color={grayColor} />
          <Text style={[typography.tiny, styles.grayColor]}>Last Refresh</Text>
        </View>
        <View style={styles.statusBarSeparator}>
        </View>
        <Text style={[typography.tiny, styles.grayColor]}>2/10/2026 at 4:18 PM</Text>
      </View>
    </View>
  )
}

function AuditScreen({ navigation, route }) {
  const { itemid } = route.params ?? {};

  const insets = useSafeAreaInsets();
  const topBarHeight = 44;
  const statusBarHeight = 28;  

  const bottomNavHeight = useBottomTabBarHeight() + 60 + 16; // 60 = navbar's bottom margin

  return (
    <View style={styles.tabContent}>
      <ScrollView
        style={{
          paddingTop: insets.top,
        }}
        contentContainerStyle={{
          paddingTop: topBarHeight + 16,
          paddingBottom: statusBarHeight + insets.bottom,
          flexGrow: 1,
        }}
      >      
        <View style={styles.generalScrollViewWrapper}>
          <Text style={[typography.headingBold, styles.screenTitle]}>Audit</Text>
          <View style={styles.generalList}>
          
            <Pressable onPress={() => navigation.navigate('AuditDetailRoute', { itemid: 3 })} style={styles.auditHistoryButton}>    
              <View style={styles.auditHistoryButtonDescriptionWrapper}>
                <Text style={[typography.small, styles.foregroundColor]}>Audit Title #3</Text>
                <Text style={[typography.tiny, styles.grayColor]}>2/10/2026 at 4:18 PM</Text>
              </View>
              <View style={styles.auditHistoryButtonStatusWrapper}>
                <Text style={[styles.statusComplete, styles.status, typography.status, styles.whiteColor]}>Completed</Text>
              </View>
              <View style={styles.auditHistoryButtonActionWrapper}>
                <IconArrowRight width="5" height="8" color={headingColor} />
              </View>
            </Pressable>      

            <Pressable onPress={() => navigation.navigate('AuditDetailRoute', { itemid: 2 })} style={styles.auditHistoryButton}>    
              <View style={styles.auditHistoryButtonDescriptionWrapper}>
                <Text style={[typography.small, styles.foregroundColor]}>Audit Title #2</Text>
                <Text style={[typography.tiny, styles.grayColor]}>2/10/2026 at 4:18 PM</Text>
              </View>
              <View style={styles.auditHistoryButtonStatusWrapper}>
                <Text style={[styles.statusNotStarted, styles.status, typography.status, styles.whiteColor]}>Not Started</Text>
              </View>
              <View style={styles.auditHistoryButtonActionWrapper}>
                <IconArrowRight width="5" height="8" color={headingColor} />
              </View>
            </Pressable>  

            <Pressable onPress={() => navigation.navigate('AuditDetailRoute', { itemid: 1 })} style={styles.auditHistoryButton}>    
              <View style={styles.auditHistoryButtonDescriptionWrapper}>
                <Text style={[typography.small, styles.foregroundColor]}>Audit Title #1</Text>
                <Text style={[typography.tiny, styles.grayColor]}>2/10/2026 at 4:18 PM</Text>
              </View>
              <View style={styles.auditHistoryButtonStatusWrapper}>
                <Text style={[styles.statusInProgress, styles.status, typography.status, styles.whiteColor]}>In Progress</Text>
              </View>
              <View style={styles.auditHistoryButtonActionWrapper}>
                <IconArrowRight width="5" height="8" color={headingColor} />
              </View>
            </Pressable>  

          </View>
        </View> 
      </ScrollView>
      <View style={[styles.topBar, { top: insets.top }]}> 
        <View style={styles.topBarLeft}> 
          <BackButton />          
        </View>
        <View style={styles.topBarRight}> 
          <View style={styles.combiTopBar}> 
            <IconPlus width="10" height="10" color={headingColor} />
            <SearchButton styleType="borderless" />
            <IconTrash width="12" height="12" color={outlineColor} />
          </View>
          
        </View>
      </View>     
      <View style={[styles.statusBar, { bottom: bottomNavHeight }]}>
        <View style={styles.statusBarRefresh}>
          <IconRefresh width="12" height="12" color={grayColor} />
          <Text style={[typography.tiny, styles.grayColor]}>Last Refresh</Text>
        </View>
        <View style={styles.statusBarSeparator}>
        </View>
        <Text style={[typography.tiny, styles.grayColor]}>2/10/2026 at 4:18 PM</Text>
      </View>
    </View>
  )
}

function AuditDetailScreen({ navigation, route }) {
  const { itemid } = route.params ?? {};

  const insets = useSafeAreaInsets();
  const topBarHeight = 44;
  const statusBarHeight = 28;  

  const bottomNavHeight = useBottomTabBarHeight() + 60 + 16; // 60 = navbar's bottom margin

  return (
    <View style={styles.tabContent}>
      <ScrollView
        style={{
          paddingTop: insets.top,
        }}
        contentContainerStyle={{
          paddingTop: topBarHeight + 16,
          paddingBottom: statusBarHeight + insets.bottom,
          flexGrow: 1,
        }}
      >      
        {/*<Text>{itemid}</Text>*/}
        <View style={styles.generalScrollViewWrapper}>
          <Text style={[typography.headingBold, styles.screenTitle]}>Audit</Text>
          <View style={styles.columnHeader}>
            <Text style={typography.tiny}>Audit Title #{itemid}</Text>
          </View>
          <View style={styles.generalList}>

            <Pressable onPress={() => navigation.navigate( 'InventoryRoute', {itemid: 1} )} style={styles.recentProductInventoryButton}>    
              <View style={styles.recentProductInventoryImgWrapper}>                                 
                <Image source={ImageSofa} style={styles.recentProductInventoryImg} />
              </View>
              <View style={styles.recentProductInventoryDescriptionWrapper}>
                <Text style={[typography.small, styles.foregroundColor]}>Pod Skirt (Unfilled) Inventory - XXL</Text>
                <Text style={[typography.tiny, styles.grayColor]}>SKU: Pod-Skirt-XXL-Unfilled-Inventory</Text>
                <View style={styles.recentProductInventoryDataWrapper}>
                  <View style={styles.onHoldWrapper}>
                    <View style={styles.recentProductInventoryDataInputWrapper}>
                      <Text style={[typography.small, styles.grayColor, styles.recentProductInventoryDataInput]}>20</Text>
                    </View>
                    <Text style={[typography.tiny, styles.foregroundColor, styles.recentProductInventoryDataCaption]}>On Hold</Text>
                  </View>
                  <IconPurpleArrowRight width="16" height="8" color={primaryColor} style={styles.onHoldArrow} />
                  <View style={styles.onHoldWrapper}>
                    <View style={styles.recentProductInventoryDataInputWrapper}>
                      <Text style={[typography.small, styles.grayColor, styles.recentProductInventoryDataInput]}>35</Text>
                    </View>
                    <Text style={[typography.tiny, styles.foregroundColor, styles.recentProductInventoryDataCaption]}>Processing</Text>
                  </View>
                </View>
              </View>
            </Pressable>  

            <Pressable onPress={() => navigation.navigate( 'InventoryRoute', {itemid: 2} )} style={styles.recentProductInventoryButton}>    
              <View style={styles.recentProductInventoryImgWrapper}>                                 
                <Image source={ImageSofa2} style={styles.recentProductInventoryImg} />
              </View>
              <View style={styles.recentProductInventoryDescriptionWrapper}>
                <Text style={[typography.small, styles.foregroundColor]}>Pod Skirt (Unfilled) Inventory - XXL</Text>
                <Text style={[typography.tiny, styles.grayColor]}>SKU: Pod-Skirt-XXL-Unfilled-Inventory</Text>
                <View style={styles.recentProductInventoryDataWrapper}>
                  <View style={styles.onHoldWrapper}>
                    <View style={styles.recentProductInventoryDataInputWrapper}>
                      <Text style={[typography.small, styles.grayColor, styles.recentProductInventoryDataInput]}>20</Text>
                    </View>
                    <Text style={[typography.tiny, styles.foregroundColor, styles.recentProductInventoryDataCaption]}>On Hold</Text>
                  </View>                  
                </View>
              </View>
            </Pressable>   

          </View>
        </View> 
      </ScrollView>
      <View style={[styles.topBar, { top: insets.top }]}> 
        <View style={styles.topBarLeft}> 
          <BackButton />          
        </View>
        <View style={styles.topBarRight}> 
          <Pressable>
            <Text style={typography.small}>Save Draft</Text>
          </Pressable>   
          <Pressable style={[styles.generalButton, styles.smallButton]}>
            <Text style={typography.small}>Publish</Text>
          </Pressable>   
          <SearchButton />
        </View>
      </View>     
      <View style={[styles.statusBar, { bottom: bottomNavHeight }]}>
        <View style={styles.statusBarRefresh}>
          <IconRefresh width="12" height="12" color={grayColor} />
          <Text style={[typography.tiny, styles.grayColor]}>Last Refresh</Text>
        </View>
        <View style={styles.statusBarSeparator}>
        </View>
        <Text style={[typography.tiny, styles.grayColor]}>2/10/2026 at 4:18 PM</Text>
      </View>
    </View>
  );
}

function SettingsScreen({ navigation, route }) {
  const { itemid } = route.params ?? {};

  const insets = useSafeAreaInsets();
  const topBarHeight = 44;
  const statusBarHeight = 28;  

  const bottomNavHeight = useBottomTabBarHeight() + 60 + 16; // 60 = navbar's bottom margin

  return (
    <View style={styles.tabContent}>
      <ScrollView
        style={{
          paddingTop: insets.top,
        }}
        contentContainerStyle={{
          paddingTop: topBarHeight + 16,
          paddingBottom: statusBarHeight + insets.bottom,
          flexGrow: 1,
        }}
      >      
        {/*<Text>{itemid}</Text>*/}
        <View style={styles.generalScrollViewWrapper}>
          <Text style={[typography.headingBold, styles.screenTitle]}>Settings</Text>
          <View style={styles.generalList}>

            <View style={styles.generalRow}>
              <View style={styles.generalAttr}>     
                <Text>Disconnect this store</Text>         
              </View>
              <View style={styles.generalValue}>    
                <Pressable style={styles.generalButton}>
                  <Text>Disconnect</Text>
                </Pressable>          
              </View>
            </View>            

          </View>
        </View> 
      </ScrollView>
      <View style={[styles.topBar, { top: insets.top }]}> 
        <View style={styles.topBarLeft}> 
          <BackButton />          
        </View>
        <View style={styles.topBarRight}> 
          <SearchButton />
        </View>
      </View>     
      <View style={[styles.statusBar, { bottom: bottomNavHeight }]}>
        <View style={styles.statusBarRefresh}>
          <IconRefresh width="12" height="12" color={grayColor} />
          <Text style={[typography.tiny, styles.grayColor]}>Last Refresh</Text>
        </View>
        <View style={styles.statusBarSeparator}>
        </View>
        <Text style={[typography.tiny, styles.grayColor]}>2/10/2026 at 4:18 PM</Text>
      </View>
    </View>
  );
}

function AppContent() {
  const isDarkMode = useColorScheme() === 'dark';  
  const insets = useSafeAreaInsets(); /* maksudnya area navigator back/home hp */  

  return (    
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName="Home"
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, size }) => {
            const color = focused ? primaryColor : headingColor;

            if (route.name === 'Home') {
              return <IconHome width={size} height={size} color={color} />;
            }
            if (route.name === 'Inventory') {
              return <IconInventory width={size} height={size} color={color} />;
            }
            if (route.name === 'Audit') {
              return <IconAudit width={size} height={size} color={color} />;
            }
            if (route.name === 'Settings') {
              return <IconSettings width={size} height={size} color={color} />;
            }
          },
          tabBarActiveTintColor: primaryColor,
          tabBarInactiveTintColor: headingColor,          
          tabBarStyle: {
            backgroundColor: 'transparent',
            position: 'absolute',              
            borderTopWidth: 0,
            borderWidth:0,
            bottom: 60,
            height: 60,
            marginHorizontal: 16,
            borderRadius: 30,
            overflow: 'hidden',
            paddingTop:5,
            elevation: 0
          },
          tabBarItemStyle: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'transparent'      
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
          },
          tabBarBackground: () => (
            <LinearGradient
              colors={[
                'rgba(238,238,238,1)',
                'rgba(255,255,255,0.3)'
              ]}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              
              style={{ 
                flex: 1,
                borderRadius: 30,
                borderWidth:1,
                borderColor: whiteColor
              }}
            >
              <View
                style={{
                  flex: 1               
                }}
              />
            </LinearGradient>
          ),
          headerShown: false,
        })}
      >
        <Tab.Screen name="Home" component={HomeStack} />
        <Tab.Screen name="Inventory" component={InventoryScreen} />
        <Tab.Screen 
          name="Audit" 
          component={AuditStack} 
          listeners={({ navigation, route }) => ({
            tabPress: e => {
              e.preventDefault(); 
              // Always reset to main Audit screen
              navigation.navigate('Audit', { screen: 'AuditRoute' });
            },
          })}
        />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );  
}

/*function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}*/

const styles = StyleSheet.create({
  primaryColor: { color: primaryColor },
  blackColor: { color: blackColor },
  whiteColor: { color: whiteColor },
  foregroundColor: { color: foregroundColor },
  backgroundColor: { color: backgroundColor },
  outlineColor: { color: outlineColor },
  grayColor: { color: grayColor },
  headingColor: { color: headingColor },

  // General
  container: {
    flex: 1,
  },
  generalScrollViewWrapper: {
    marginHorizontal:16,
    marginBottom:36
  },
  screenTitle: {
    marginBottom:16
  },
  columnHeader: {
    flexDirection: 'row',
    paddingHorizontal:16,
    marginBottom:16,
    justifyContent: 'space-between'
  },  
  generalButton: {
    backgroundColor: whiteColor,
    paddingVertical:16,
    paddingHorizontal:20,
    borderRadius:16,
    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    // Android shadow
    elevation: 6,
  },
  smallButton: {
    paddingTop:2,
    paddingBottom:6,
    paddingHorizontal:10,
  },
  generalRow: {
    flexDirection: 'row',
    gap:16,
    alignItems: 'center'
  },
  generalAttr: {
    flex:1,
  },
  generalValue: {
  
  },

  tabContent: {
    backgroundColor: backgroundColor,
    color: '#ffffff',
    flex: 1
  },
  tabContentText: {
    color: '#ffffff'
  },
  welcomeHeader: {
    padding:16,
    paddingTop:119,
    marginBottom:24,
    height:220,
    backgroundColor: primaryColor,
    borderBottomLeftRadius:16,
    borderBottomRightRadius:16
  },
  auditHistoryWrapper: {
    marginHorizontal:16,
    marginBottom:36
  },
  sectionTitle: {
    marginBottom:16
  },
  auditHistoryList: {
    flexDirection: 'column', 
    gap: 8
  },  
  
  auditHistoryButton: {
    flexDirection: 'row',
    gap:16,
    borderRadius:16,
    padding:16,
    alignItems: 'center',
    backgroundColor:'rgba(255,255,255,1)',
    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    // Android shadow
    elevation: 6,
  },
  auditHistoryButtonDescriptionWrapper: {
    flexDirection: 'column',
    flex:1,
    gap:5
  },
  auditHistoryButtonStatusWrapper: {
  },
  status: {
    fontSize:fontSizeStatus,
    textTransform: 'uppercase',
    paddingHorizontal:8,
    paddingVertical:3,
    borderRadius: 16
  },
  statusComplete: {
    backgroundColor: completeColor
  },
  statusNotStarted: {
    backgroundColor: notStartedColor
  },
  statusInProgress: {
    backgroundColor: primaryColor
  },
  auditHistoryButtonActionWrapper: {
  },

  recentProductInventoryWrapper: {
    marginHorizontal:16,
    marginBottom:36
  },
  recentProductInventoryList: {
    flexDirection: 'column', 
    gap: 8
  },
  recentProductInventoryImgWrapper: {
    justifyContent: 'center'
  },
  recentProductInventoryImg: {
    width: 90,
    height: 90,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth:1,
    borderColor: lightBorderColor,
    backgroundColor: whiteColor
  },
  recentProductInventoryButton: {
    flexDirection: 'row',
    gap:16,
    alignItems: 'center',
    borderRadius:24,    
    padding:16,
    backgroundColor:'rgba(255,255,255,1)',
    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    // Android shadow
    elevation: 6,
  },
  recentProductInventoryDescriptionWrapper: {
    flexDirection: 'column', 
    gap: 8,
    flex:1
  },
  recentProductInventoryDataWrapper: {
    flexDirection: 'row',
    gap:10,
    marginTop:16
  },
  onHoldWrapper: {
    flexDirection: 'column', 
    gap: 6,
    justifyContent:'center',
    flex:1
  },
  onHoldArrow: {
    paddingBottom:16
  },
  recentProductInventoryDataInputWrapper: {
    backgroundColor: backgroundColor,
    borderRadius: 16,
    borderWidth:1,
    borderColor: lightBorderColor,
    padding:10,
    paddingTop:8,
    paddingBottom:12
  },
  recentProductInventoryDataInput: {
    color: grayColor,
    textAlign: 'center',
    height:15
  },
  recentProductInventoryDataCaption: {
    textTransform: 'uppercase',
    textAlign: 'center'
  },

  // Top Bar
  topBar: {
    position: 'absolute', 
    left: 0, 
    right: 0, 
    height: 44,
    flexDirection:'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap:8,
    marginHorizontal:16,
    paddingVertical:4,
  },
  topBarLeft: {
    flexDirection:'row',
    gap:8,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  topBarRight: {
    flexDirection:'row',
    gap:8,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  combiTopBar: {
    flexDirection:'row',
    gap:24,
    padding:8,
    borderRadius:999,
    backgroundColor:whiteColor,
    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    // Android shadow
    elevation: 6,
  },
  backButton: {
    width:36,height:36,
    backgroundColor:whiteColor,
    borderRadius:999,
    justifyContent: 'center',
    alignItems: 'center',
    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    // Android shadow
    elevation: 6,
  },
  searchButton: {
    width:28,
    height:28,
    backgroundColor:whiteColor,
    borderRadius:999,
    justifyContent: 'center',
    alignItems: 'center',
    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    // Android shadow
    elevation: 6,
  },
  searchButtonBorderless: {
    
  },

  // Status Bar
  statusBar: {
    position: 'absolute', 
    bottom: 0, 
    left: 0, 
    right: 0, 
    height: 28,
    paddingVertical:8,
    paddingHorizontal:16,
    backgroundColor: whiteColor,
    borderRadius: 999,
    marginHorizontal:16,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    gap:8,
    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    // Android shadow
    elevation: 6,
  },
  statusBarRefresh: {
    flexDirection: 'row',
    gap:6
  },
  statusBarSeparator: {
    flex:1,
    height:1,
    backgroundColor: outlineColor
  },

  // Audit History Screen
  generalList: {
    flexDirection: 'column', 
    gap: 8
  },
  generalInventoryButton: {
    flexDirection: 'row',
    gap:16,
    alignItems: 'center',
    borderRadius:24,    
    padding:16,
    backgroundColor:'rgba(255,255,255,1)',
    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    // Android shadow
    elevation: 6,
  },
  generalInventoryImgWrapper: {
    justifyContent: 'center'
  },
  generalInventoryImg: {
    width: 90,
    height: 90,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth:1,
    borderColor: lightBorderColor,
    backgroundColor: whiteColor
  },
  generalInventoryDescriptionWrapper: {
    flexDirection: 'column', 
    gap: 8,
    flex:1
  },
  generalDataInputWrapper: {
    flexDirection: 'column', 
    gap: 6,
    justifyContent:'center',
  },
  generalDataInput: {
    backgroundColor: backgroundColor,
    borderRadius: 16,
    borderWidth:1,
    borderColor: lightBorderColor,
    padding:10,
    paddingTop:14,
    paddingBottom:18,
    minWidth:64
  },
  
});

/*export default App;*/
export default function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );
}

